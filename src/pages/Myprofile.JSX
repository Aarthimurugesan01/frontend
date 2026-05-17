import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box, Typography, Avatar, Button, TextField, Chip,
  Paper, CircularProgress, Alert, Stack
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SchoolIcon from "@mui/icons-material/School";

const API_URL = "http://localhost:5000/api";
const BASE_URL = "http://localhost:5000";

const EXAMS = [
  "UPSC CSE", "TNPSC Group 1", "TNPSC Group 2",
  "SSC CGL", "RRB NTPC", "Bank PO", "NEET", "JEE",
];

const removeBtn = {
  background: "none",
  border: "1px solid #f7c1c1",
  borderRadius: 6,
  color: "#c0392b",
  fontSize: 12,
  padding: "3px 10px",
  cursor: "pointer",
};

function getInitials(name = "") {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [bio, setBio] = useState("");
  const [education, setEducation] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [exam, setExam] = useState("");
  const [resume, setResume] = useState(null);
  const [resumeRemoved, setResumeRemoved] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API_URL}/profile/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      populate(res.data);
      setProfile(res.data);
    } catch {
      setIsError(true);
      setMessage("Failed to load profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const populate = (p) => {
    setBio(p.bio || "");
    setEducation(
      p.education?.length
        ? p.education
        : [{ degree: "", school: "", startYear: "", endYear: "" }]
    );
    setSkills(p.skills || []);
    setExam(p.interestedExam || "");
    setPhotoPreview(
      p.profilePhoto ? `${BASE_URL}/uploads/${p.profilePhoto}` : null
    );
    setPhoto(null);
    setResume(null);
    setResumeRemoved(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const formData = new FormData();
      if (photo) formData.append("photo", photo);
      if (resume) formData.append("resume", resume);
      if (resumeRemoved) formData.append("removeResume", "true");
      formData.append("bio", bio);
      formData.append("education", JSON.stringify(education));
      formData.append("skills", JSON.stringify(skills));
      formData.append("interestedExam", exam);

      const res = await axios.put(`${API_URL}/profile/setup`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setProfile(res.data);
      populate(res.data);
      setIsError(false);
      setMessage("Profile saved successfully!");
      setEditMode(false);
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || "Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    populate(profile);
    setEditMode(false);
    setMessage("");
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) setSkills([...skills, s]);
    setSkillInput("");
  };

  const removeSkill = (s) => setSkills(skills.filter((sk) => sk !== s));

  const addEdu = () =>
    setEducation([...education, { degree: "", school: "", startYear: "", endYear: "" }]);

  const removeEdu = (i) =>
    setEducation(education.filter((_, idx) => idx !== i));

  const updateEdu = (i, field, val) => {
    const updated = [...education];
    updated[i][field] = val;
    setEducation(updated);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const resumeUrl = profile?.resumeFile
    ? `${BASE_URL}/uploads/${profile.resumeFile}`
    : null;

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f6fa", py: 4, px: 2 }}>
      <Box sx={{ maxWidth: 680, mx: "auto" }}>

        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: "#1a1a1a" }}>
          My Profile
        </Typography>

        {message && (
          <Alert
            severity={isError ? "error" : "success"}
            sx={{ mb: 2 }}
            onClose={() => setMessage("")}
          >
            {message}
          </Alert>
        )}

        <Paper sx={{ p: 3, mb: 2, borderRadius: 3, display: "flex", alignItems: "center", gap: 2.5 }}>
          <Avatar
            src={photoPreview || undefined}
            sx={{ width: 76, height: 76, bgcolor: "#CECBF6", color: "#3C3489", fontSize: 26, fontWeight: 700 }}
          >
            {!photoPreview && getInitials(profile?.name)}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography fontWeight={700} fontSize={18} color="#1a1a1a">
              {profile?.name}
            </Typography>
            <Typography fontSize={13} color="text.secondary" mb={0.8}>
              {profile?.email}
            </Typography>
            {profile?.interestedExam && (
              <Chip
                label={profile.interestedExam}
                size="small"
                sx={{ bgcolor: "#E1F5EE", color: "#085041", border: "1px solid #5DCAA5" }}
              />
            )}
          </Box>
          {!editMode && (
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => setEditMode(true)}
              sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
            >
              Edit Profile
            </Button>
          )}
        </Paper>

        {!editMode && (
          <>
            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              {/* ✅ letterSpacing moved to sx */}
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                BIO
              </Typography>
              <Typography
                sx={{ fontSize: 14, mt: 0.5, lineHeight: 1.8, color: profile?.bio ? "#1a1a1a" : "text.disabled" }}
              >
                {profile?.bio || "No bio added yet"}
              </Typography>
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              {/* ✅ letterSpacing moved to sx */}
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                SKILLS
              </Typography>
              <Box sx={{ mt: 1.5, display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                {profile?.skills?.length
                  ? profile.skills.map((s) => (
                      <Chip
                        key={s}
                        label={s}
                        size="small"
                        sx={{ bgcolor: "#EEEDFE", color: "#3C3489", border: "1px solid #AFA9EC" }}
                      />
                    ))
                  : <Typography fontSize={13} color="text.disabled">No skills added yet</Typography>}
              </Box>
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <SchoolIcon fontSize="small" sx={{ color: "#534AB7" }} />
                {/* ✅ letterSpacing moved to sx */}
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                  EDUCATION
                </Typography>
              </Box>
              {profile?.education?.filter((e) => e.degree || e.school).length
                ? profile.education
                    .filter((e) => e.degree || e.school)
                    .map((e, i) => (
                      <Box key={i} sx={{ borderLeft: "3px solid #CECBF6", pl: 2, mb: 1.5 }}>
                        <Typography fontSize={14} fontWeight={700}>{e.degree}</Typography>
                        <Typography fontSize={13} color="text.secondary">{e.school}</Typography>
                        {(e.startYear || e.endYear) && (
                          <Typography fontSize={12} color="text.disabled">
                            {e.startYear} – {e.endYear}
                          </Typography>
                        )}
                      </Box>
                    ))
                : <Typography fontSize={13} color="text.disabled">No education added yet</Typography>}
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              {/* ✅ letterSpacing moved to sx */}
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                RESUME
              </Typography>
              {resumeUrl ? (
                <Box
                  sx={{
                    display: "flex", alignItems: "center", gap: 1.5, mt: 1,
                    bgcolor: "#E1F5EE", p: 1.5, borderRadius: 2, border: "1px solid #9fe1cb",
                  }}
                >
                  <UploadFileIcon sx={{ color: "#085041" }} />
                  <Typography fontSize={13} color="#085041" fontWeight={500} sx={{ flex: 1 }}>
                    Resume uploaded
                  </Typography>
                  <Button
                    size="small"
                    href={resumeUrl}
                    target="_blank"
                    sx={{ textTransform: "none", color: "#085041", fontWeight: 600 }}
                  >
                    View
                  </Button>
                </Box>
              ) : (
                <Typography fontSize={13} color="text.disabled" mt={0.5}>
                  No resume uploaded yet
                </Typography>
              )}
            </Paper>
          </>
        )}

        {editMode && (
          <>
            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} mb={2}>
                Profile Photo
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
                <Avatar
                  src={photoPreview || undefined}
                  sx={{ width: 68, height: 68, bgcolor: "#CECBF6", color: "#3C3489", fontSize: 24, fontWeight: 700 }}
                >
                  {!photoPreview && getInitials(profile?.name)}
                </Avatar>
                <Box>
                  <label htmlFor="photo-edit-input">
                    <input
                      id="photo-edit-input"
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handlePhotoChange}
                    />
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AddPhotoAlternateIcon />}
                      size="small"
                      sx={{ textTransform: "none" }}
                    >
                      Change Photo
                    </Button>
                  </label>
                  <Typography variant="caption" display="block" color="text.secondary" mt={0.5}>
                    JPG / PNG · max 2 MB
                  </Typography>
                </Box>
              </Box>
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                Bio
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                size="small"
                placeholder="Write a short intro about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                Skills
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 1.5 }}>
                {skills.map((s) => (
                  <Chip
                    key={s}
                    label={s}
                    size="small"
                    onDelete={() => removeSkill(s)}
                    sx={{ bgcolor: "#EEEDFE", color: "#3C3489", border: "1px solid #AFA9EC" }}
                  />
                ))}
              </Box>
              <Box sx={{ display: "flex", gap: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Type a skill and press Add"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") { e.preventDefault(); addSkill(); }
                  }}
                />
                <Button
                  variant="contained"
                  onClick={addSkill}
                  sx={{ whiteSpace: "nowrap", background: "#534AB7", "&:hover": { background: "#3C3489" } }}
                >
                  Add
                </Button>
              </Box>
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                Education
              </Typography>
              {education.map((edu, i) => (
                <Box
                  key={i}
                  sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 2, mb: 1.5, bgcolor: "#fafafa" }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                    <Typography variant="caption" fontWeight={700} color="text.secondary">
                      #{i + 1}
                    </Typography>
                    {education.length > 1 && (
                      <button type="button" onClick={() => removeEdu(i)} style={removeBtn}>
                        Remove
                      </button>
                    )}
                  </Box>
                  <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, mb: 1.5 }}>
                    <TextField
                      size="small"
                      label="Degree / Course"
                      placeholder="e.g. B.A. History"
                      value={edu.degree}
                      onChange={(e) => updateEdu(i, "degree", e.target.value)}
                    />
                    <TextField
                      size="small"
                      label="Institution"
                      placeholder="College / University"
                      value={edu.school}
                      onChange={(e) => updateEdu(i, "school", e.target.value)}
                    />
                  </Box>
                  <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
                    <TextField
                      size="small"
                      label="Start Year"
                      placeholder="2019"
                      value={edu.startYear}
                      onChange={(e) => updateEdu(i, "startYear", e.target.value)}
                    />
                    <TextField
                      size="small"
                      label="End Year"
                      placeholder="2022"
                      value={edu.endYear}
                      onChange={(e) => updateEdu(i, "endYear", e.target.value)}
                    />
                  </Box>
                </Box>
              ))}
              <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={addEdu}
                sx={{ borderStyle: "dashed", textTransform: "none" }}
              >
                Add Education
              </Button>
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                Interested Exam
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: 1 }}>
                {EXAMS.map((ex) => (
                  <Button
                    key={ex}
                    variant={exam === ex ? "contained" : "outlined"}
                    size="small"
                    onClick={() => setExam(ex)}
                    startIcon={exam === ex ? <CheckCircleIcon /> : null}
                    sx={{
                      justifyContent: "flex-start",
                      textTransform: "none",
                      fontSize: 12,
                      ...(exam === ex
                        ? { background: "#534AB7", "&:hover": { background: "#3C3489" } }
                        : {}),
                    }}
                  >
                    {ex}
                  </Button>
                ))}
              </Box>
            </Paper>

            <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} mb={1.5}>
                Resume / CV
              </Typography>

              {resume ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, bgcolor: "#E1F5EE", p: 1.5, borderRadius: 2, border: "1px solid #9fe1cb" }}>
                  <UploadFileIcon sx={{ color: "#085041" }} />
                  <Typography fontSize={13} color="#085041" fontWeight={500} sx={{ flex: 1 }}>
                    {resume.name}
                  </Typography>
                  <button style={removeBtn} onClick={() => setResume(null)}>Remove</button>
                </Box>
              ) : resumeUrl && !resumeRemoved ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, bgcolor: "#E1F5EE", p: 1.5, borderRadius: 2, border: "1px solid #9fe1cb" }}>
                  <UploadFileIcon sx={{ color: "#085041" }} />
                  <Typography fontSize={13} color="#085041" fontWeight={500} sx={{ flex: 1 }}>
                    Existing resume
                  </Typography>
                  <Button size="small" href={resumeUrl} target="_blank" sx={{ color: "#085041", textTransform: "none" }}>
                    View
                  </Button>
                  <button style={removeBtn} onClick={() => setResumeRemoved(true)}>Remove</button>
                </Box>
              ) : (
                <label htmlFor="resume-edit-input">
                  <input
                    id="resume-edit-input"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    style={{ display: "none" }}
                    onChange={(e) => { if (e.target.files[0]) { setResume(e.target.files[0]); setResumeRemoved(false); } }}
                  />
                  <Box
                    component="span"
                    sx={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 0.8,
                      p: 3, border: "1.5px dashed #ccc", borderRadius: 2, bgcolor: "#fafafa",
                      cursor: "pointer", textAlign: "center",
                      "&:hover": { bgcolor: "#f0f0f0", borderColor: "#999" },
                    }}
                  >
                    <UploadFileIcon sx={{ fontSize: 30, color: "#aaa" }} />
                    <Typography variant="body2" color="text.secondary">Click to upload resume</Typography>
                    <Typography variant="caption" color="text.disabled">PDF or DOC · max 5 MB</Typography>
                  </Box>
                </label>
              )}
            </Paper>

            <Box sx={{ display: "flex", gap: 1.5, mb: 4 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleSave}
                disabled={saving}
                startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                sx={{
                  borderRadius: 2, py: 1.5,
                  background: "#534AB7", "&:hover": { background: "#3C3489" },
                  fontWeight: 700, fontSize: 15, textTransform: "none",
                }}
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={handleCancel}
                startIcon={<CloseIcon />}
                sx={{ borderRadius: 2, py: 1.5, minWidth: 120, textTransform: "none", fontWeight: 600 }}
              >
                Cancel
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}