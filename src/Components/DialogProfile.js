import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { Snackbar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Api from "../services/Api";

function ProfileInline({ mode }) {
  const [profileData, setProfileData] = useState(null);
  const [profileEdit, setProfileEdit] = useState(false);
  const [updateName, setUpdateName] = useState("");
  const [updatePass, setUpdatePass] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleProfileEditOpen = () => {
    setProfileEdit(true);
    setUpdateName(profileData.name);
  };

  const handleProfileEditClose = () => {
    setProfileEdit(false);
  };

  const handleProfileUpdate = () => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await Api.put(
          "user/update",
          { name: updateName, password: updatePass || undefined },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (updatePass) {
          setError("Password Updated");
          setTimeout(() => {
            localStorage.removeItem("token");
            nav("/");
          }, 1500);
          return;
        }

        if (profileData.name !== updateName) {
          setError("Name Updated");
          setTimeout(() => {
            window.location.reload();
          }, 1500);
        } else {
          setError("No Updates");
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await Api.get("/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfileData(res.data);
      } catch (error) {
        console.error("Error fetching data from API:", error);
      }
    };
    fetchData();
  }, []);

  if (!profileData) return null;

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-white shadow-md rounded-xl border border-gray-200 dark:border-gray-700 p-4 flex flex-col gap-4">
      {!profileEdit ? (
        <>
          <div className="font-medium text-xl">
            <p>
              <strong>Name:</strong> {profileData.name}
            </p>
            <p>
              <strong>Email:</strong> {profileData.email}
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleProfileEditOpen}>Edit</Button>
            <Button onClick={() =>{ nav("/");localStorage.removeItem("token");}} color="error">
              Logout
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <TextField
            fullWidth
            variant="filled"
            value={updateName}
            onChange={(e) => setUpdateName(e.target.value)}
            label="Name"
          />
          <TextField
            fullWidth
            variant="filled"
            value={profileData.email}
            disabled
            label="Email"
          />
          <TextField
            fullWidth
            variant="filled"
            placeholder="New Password"
            onChange={(e) => setUpdatePass(e.target.value)}
          />
          <div className="flex gap-2">
            <Button onClick={handleProfileUpdate}>Update</Button>
            <Button onClick={handleProfileEditClose} color="secondary">
              Cancel
            </Button>
          </div>
        </div>
      )}
      {error && (
        <Snackbar
          open={Boolean(error)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          onClose={() => setError("")}
          autoHideDuration={2000}
          message={error}
        />
      )}
    </div>
  );
}

export default ProfileInline;
