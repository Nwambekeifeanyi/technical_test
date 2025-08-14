const message = document.getElementById("message");
const uploadBtn = document.getElementById('uploadBtn')
const toggleOpen = document.getElementById('toggleOpen')
const toggleClose = document.getElementById('toggleClose')
const profilePanel = document.getElementById('profilePanel')
const navBar = document.getElementById('navBar')

// alert('hi')


function subscribe(plan) {


  // alert(plan) 

  
// throw new Error()
  formData = {
    plan
  }


  fetch("/account/subscribe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        // alert(data.success)
       
        message.hidden = false;
        message.innerHTML = data.success;
        message.classList.add("success-message");
        
        setInterval(() => {
          message.classList.remove("success-message");
          window.location.reload()
        }, 3000);
        
       
      }

      if (data.error) {
        alert(data.error)
        message.hidden = false;
        message.innerHTML = data.error;
        // message.style.backgroundColor = "red";
        message.style.color = "red";
        // message.style.padding = 10;
        // message.style.width = 40;

        setTimeout(() => {
          message.hidden = true;
        }, 3000);
      }
    })
    .catch((err) => {});

}
function toggle_activate(id) {

  const component_id = id

  // alert(question_id)

  if (id == null || id ==undefined || id == '') {
    message.hidden = false
    message.classList.add("error-message");
    message.innerHTML = 'something went wrong, try again'

    setTimeout(() => {
      message.hidden = true
      message.classList.remove("error-message");
    }, 3000);
    throw Error('something went wrong, try again')

  }

  formData = {
    component_id,
  }


  fetch("/admin/activate_deactivate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        // alert(data.success)
       
        message.hidden = false;
        message.innerHTML = data.success;
        message.classList.add("success-message");
        
        setInterval(() => {
          message.classList.remove("success-message");
          window.location.reload()
        }, 3000);
        
       
      }

      if (data.error) {
        alert(data.error)
        message.hidden = false;
        message.innerHTML = data.error;
        // message.style.backgroundColor = "red";
        message.style.color = "red";
        // message.style.padding = 10;
        // message.style.width = 40;

        setTimeout(() => {
          message.hidden = true;
        }, 3000);
      }
    })
    .catch((err) => {});

}
function delete_user(id) {

  const user_id = id


  if (id == null || id ==undefined || id == '') {
    message.hidden = false
    message.classList.add("error-message");
    message.innerHTML = 'something went wrong, try again'

    setTimeout(() => {
      message.hidden = true
      message.classList.remove("error-message");
    }, 3000);
    throw Error('something went wrong, try again')

  }

  formData = {
    user_id,
  }


  fetch("/admin/delete_user", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        // alert(data.success)
       
        message.hidden = false;
        message.innerHTML = data.success;
        message.classList.add("success-message");
        
        // alert('wwwwwwwwwwww')
        setInterval(() => {
          message.classList.remove("success-message");
          window.location.reload()
        }, 3000);
        
       
      }

      if (data.error) {
        alert(data.error)
        message.hidden = false;
        message.innerHTML = data.error;
        // message.style.backgroundColor = "red";
        message.style.color = "red";
        // message.style.padding = 10;
        // message.style.width = 40;

        setTimeout(() => {
          message.hidden = true;
        }, 3000);
      }
    })
    .catch((err) => {});

}


function resolve_incident(id) {

  const incident_id = id


  if (id == null || id ==undefined || id == '') {
    message.hidden = false
    message.classList.add("error-message");
    message.innerHTML = 'something went wrong, try again'

    setTimeout(() => {
      message.hidden = true
      message.classList.remove("error-message");
    }, 3000);
    throw Error('something went wrong, try again')

  }

  formData = {
    incident_id,
  }


  fetch("/admin/resolve_incident", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        // alert(data.success)
       
        message.hidden = false;
        message.innerHTML = data.success;
        message.classList.add("success-message");
        
        // alert('wwwwwwwwwwww')
        setInterval(() => {
          message.classList.remove("success-message");
          window.location.reload()
        }, 3000);
        
       
      }

      if (data.error) {
        alert(data.error)
        message.hidden = false;
        message.innerHTML = data.error;
        // message.style.backgroundColor = "red";
        message.style.color = "red";
        // message.style.padding = 10;
        // message.style.width = 40;

        setTimeout(() => {
          message.hidden = true;
        }, 3000);
      }
    })
    .catch((err) => {});

}



function openProfile() {
  toggleOpen.hidden = true
toggleClose.hidden = false
// profilePanel.hidden = false

profilePanel.style.height = '220px'
}

function closeProfile() {
  toggleOpen.hidden = false
  toggleClose.hidden = true
  // profilePanel.hidden = true
  profilePanel.style.height = '0%'
}












