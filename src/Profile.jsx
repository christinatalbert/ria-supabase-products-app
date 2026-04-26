function Profile({ user }) {
  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
      <p>User ID: {user.id}</p>
    </div>
  )
}

export default Profile

