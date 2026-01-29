function Profile() {
  const age = 19;
  const location = "Nigeria";
  const status = "Computer Science Student";

  return (
    <div className="profile">
      <p>Age: {age}</p>
      <p>Location: {location}</p>
      <p>Status: {status}</p>
    </div>
  );
}

export default Profile;
