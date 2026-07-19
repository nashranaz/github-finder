function getUser() {
  let username = document.getElementById('username').value;
  let profile = document.getElementById('profile');

  if(username.trim() === "") {
    profile.innerHTML = "Please enter a username";
    return;
  }

  profile.innerHTML = "Loading...";

  fetch(`https://api.github.com/users/${username}`)
  .then((response) => response.json())
  .then((user) => {
    if(user.message === "Not Found") {
      profile.innerHTML = 'User Not found';
      return;
    }

    profile.innerHTML = `
      <div>
        <img src="${user.avatar_url}" width="80" style="border-radius:50%">
        <p><b>Name:</b> ${user.name || 'No Name'}</p>
        <p><b>Bio:</b> ${user.bio || 'No Bio'}</p>
        <p><b>Followers:</b> ${user.followers}</p>
        <p><b>Following:</b> ${user.following}</p>
        <p><a href="${user.html_url}" target="_blank">View Github Profile</a></p>
      </div>
    `;
  })
  .catch((error) => {
    profile.innerHTML = "Error fetching data";
  })
}