import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box, Typography, Button, TextField, Avatar, Chip,
  Paper, IconButton, CircularProgress, Alert
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import AddIcon from "@mui/icons-material/Add";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SendIcon from "@mui/icons-material/Send";

const API_URL = "http://localhost:5000/api";

const EXAMS = [
  "UPSC CSE", "TNPSC Group 1", "TNPSC Group 2",
  "SSC CGL", "RRB NTPC", "Bank PO", "NEET", "JEE",
];

const removeBtn = {
  background: 'none',
  border: '1px solid #f7c1c1',
  borderRadius: 6,
  color: '#c0392b',
  fontSize: 12,
  padding: '3px 10px',
  cursor: 'pointer'
};

export default function ProfileSetup() {
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [bio, setBio] = useState("");
  const [education, setEducation] = useState([
    { degree: "", school: "", startYear: "", endYear: "" },
  ]);
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);
  const [exam, setExam] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const userName = localStorage.getItem("userName") || "User";
  const initials = userName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const addEducation = () =>
    setEducation([...education, { degree: "", school: "", startYear: "", endYear: "" }]);

  const removeEducation = (i) =>
    setEducation(education.filter((_, idx) => idx !== i));

  const updateEducation = (i, field, val) => {
    const updated = [...education];
    updated[i][field] = val;
    setEducation(updated);
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) setSkills([...skills, s]);
    setSkillInput("");
  };

  const removeSkill = (s) => setSkills(skills.filter((sk) => sk !== s));

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (file) setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      if (photo) formData.append("photo", photo);
      if (resume) formData.append("resume", resume);
      formData.append("bio", bio);
      formData.append("education", JSON.stringify(education));
      formData.append("skills", JSON.stringify(skills));
      formData.append("interestedExam", exam);

      await axios.put(`${API_URL}/profile/setup`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      localStorage.setItem("profileComplete", "true");
      navigate("/dashboard");

    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || "Failed to save profile.");
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f6fa", py: 4, px: 2 }}>
      <Box sx={{ maxWidth: 680, mx: "auto" }}>

       
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={700} color="#1a1a1a">Complete your profile</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Fill in your details so admins and mentors can know you better.
          </Typography>
        </Box>

        {message && (
          <Alert severity={isError ? "error" : "success"} sx={{ mb: 2 }} onClose={() => setMessage("")}>
            {message}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>

        
          <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Profile Photo</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
              <Avatar
                src={photoPreview || undefined}
                sx={{ width: 80, height: 80, bgcolor: "#CECBF6", color: "#3C3489", fontSize: 28, fontWeight: 700 }}
              >
                {!photoPreview && initials}
              </Avatar>
              <Box>
                <label htmlFor="photo-upload">
                  <input id="photo-upload" type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: "none" }} />
                  <Button variant="outlined" component="span" startIcon={<AddPhotoAlternateIcon />} size="small">
                    Upload Photo
                  </Button>
                </label>
                <Typography variant="caption" display="block" color="text.secondary" mt={0.5}>
                  JPG or PNG, max 2 MB
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Bio</Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Write a short intro — who you are, your goal, what you're preparing for..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              size="small"
            />
          </Paper>

          <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Education</Typography>
            {education.map((edu, i) => (
              <Box key={i} sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 2, mb: 2, bgcolor: "#fafafa" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">#{i + 1}</Typography>
                  {education.length > 1 && (
                    <button type="button" onClick={() => removeEducation(i)} style={removeBtn}>Remove</button>
                  )}
                </Box>
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, mb: 1.5 }}>
                  <TextField size="small" label="Degree / Course" placeholder="e.g. B.A. Political Science" value={edu.degree} onChange={(e) => updateEducation(i, "degree", e.target.value)} />
                  <TextField size="small" label="Institution" placeholder="College / University" value={edu.school} onChange={(e) => updateEducation(i, "school", e.target.value)} />
                </Box>
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
                  <TextField size="small" label="Start Year" placeholder="2019" value={edu.startYear} onChange={(e) => updateEducation(i, "startYear", e.target.value)} />
                  <TextField size="small" label="End Year" placeholder="2022" value={edu.endYear} onChange={(e) => updateEducation(i, "endYear", e.target.value)} />
                </Box>
              </Box>
            ))}
            <Button
              fullWidth
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={addEducation}
              sx={{ borderStyle: "dashed" }}
            >
              Add Education
            </Button>
          </Paper>

        
          <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Skills</Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
              {skills.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  onDelete={() => removeSkill(s)}
                  sx={{ background: "#EEEDFE", color: "#3C3489", border: "1px solid #AFA9EC" }}
                  size="small"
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
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
              />
              <Button variant="contained" onClick={addSkill} sx={{ whiteSpace: "nowrap" }}>Add</Button>
            </Box>
          </Paper>

      
          <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Interested Exam</Typography>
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
                    fontSize: 13,
                    ...(exam === ex ? {
                      background: "#534AB7",
                      "&:hover": { background: "#3C3489" }
                    } : {})
                  }}
                >
                  {ex}
                </Button>
              ))}
            </Box>
          </Paper>

          <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>Resume / CV</Typography>
            {resume ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, p: 2, bgcolor: "#e1f5ee", borderRadius: 2, border: "1px solid #9fe1cb" }}>
                <UploadFileIcon sx={{ color: "#085041" }} />
                <Typography variant="body2" fontWeight={500} color="#085041" sx={{ flex: 1 }}>{resume.name}</Typography>
                <button type="button" onClick={() => setResume(null)} style={removeBtn}>Remove</button>
              </Box>
            ) : (
              <label htmlFor="resume-upload">
                <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} style={{ display: "none" }} />
                <Box
                  component="span"
                  sx={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 1,
                    p: 3, border: "1.5px dashed #ccc", borderRadius: 2, bgcolor: "#fafafa",
                    cursor: "pointer", textAlign: "center",
                    "&:hover": { bgcolor: "#f0f0f0", borderColor: "#999" }
                  }}
                >
                  <UploadFileIcon sx={{ fontSize: 32, color: "#aaa" }} />
                  <Typography variant="body2" color="text.secondary">Click to upload resume</Typography>
                  <Typography variant="caption" color="text.disabled">PDF or DOC — max 5 MB</Typography>
                </Box>
              </label>
            )}
          </Paper>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
            sx={{ borderRadius: 2, py: 1.5, background: "#534AB7", "&:hover": { background: "#3C3489" }, fontWeight: 700, fontSize: 15 }}
          >
            {loading ? "Saving..." : "Save & Go to Dashboard"}
          </Button>

        </Box>
      </Box>
    </Box>
  );
}
