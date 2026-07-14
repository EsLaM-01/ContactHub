var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupSelectInput = document.getElementById("groupSelect");
var notesInput = document.getElementById("notes");
var favoriteInput = document.getElementById("favorite");
var emrganceInput = document.getElementById("emrgance");
var noShow = document.getElementById("noShow");
var contactList;
var myIndex = "";
var btnSave = document.getElementById("btnSave");
var btnUpdate = document.getElementById("btnUpdate");
var searchInp = document.getElementById("searchInp");
// var nummerFav = document.getElementById("nummerFav");
// var total = document.getElementById("total");

if (localStorage.getItem("contact") == null) {
  contactList = [];
} else {
  contactList = JSON.parse(localStorage.getItem("contact"));
  showContact();
  showFavorit();
  showEmrgence();
  clearInput();
}
function saveContacts() {
  if (!fullNameInput.classList.contains("is-valid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name must contain only letters and spaces (2–50 characters)",
    });
    return;
  }

  if (!phoneNumberInput.classList.contains("is-valid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid Egyptian mobile number",
    });
    return;
  }

  if (
    emailAddressInput.value !== "" &&
    !emailAddressInput.classList.contains("is-valid")
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return;
  }

  var contact = {
    name: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    groupSelect: groupSelectInput.value,
    notes: notesInput.value,
    favorite: favoriteInput.checked,
    emrgance: emrganceInput.checked,
  };

  contactList.push(contact);

  showContact();
  showFavorit();
  showEmrgence();
  clearInput();
  localStorage.setItem("contact", JSON.stringify(contactList));
  Swal.fire({
    icon: "success",
    title: "Contact Added",
    text: "The contact has been added successfully.",
    timer: 1500,
    showConfirmButton: false,
  });
}
function showContact() {
  document.getElementById("total").innerHTML =
    `<h2 class="fw-bold fs-20 m-0 p-0 ">${contactList.length}</h2>`;
  if (contactList.length == 0) {
    document.getElementById("viewContact").innerHTML =
      `<div class="d-flex flex-column justify-content-center align-items-center py-5">
                                <div
                                    class="bg-secondary bg-opacity-10 text-light circle-80 rounded-3  d-flex align-items-center justify-content-center">
                                    <i class="fa-solid fa-contact-book text-dark text-opacity-25 fs-4"></i>
                                </div>
                                <h4 class="mt-3">
                                    No contacts found
                                </h4>
                                <p class="text-secondary">
                                    Click "Add Contact" to get started
                                </p>
                            </div>`;
    return;
  }
  var cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    var emailHtml = "";
    var emailIconHtml = "";
    var addressHtml = "";
    var favoriteHtml = "";
    var emrganceHtml = "";
    var emrganceBadgeHtml = "";
    var groupHtml = "";

    if (contactList[i].emailAddress != "") {
      emailHtml = `<div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
            <span class="d-flex align-items-center justify-content-center bg-primary me-1 bg-opacity-10 circle-25 rounded-3">
              <i class="fa-solid fa-envelope color-purple-100 fa-xs "></i>
            </span>
            <span class="d-inline">${contactList[i].emailAddress}</span>
          </div>`;
      emailIconHtml = `<a href="mailto:${contactList[i].emailAddress}" class="text-decoration-none">
  <span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3">
    <i class="fa-solid fa-envelope color-purple-100"></i>
  </span>
</a>`;
    }
    if (contactList[i].address != "") {
      addressHtml = `<div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
            <span class="d-flex align-items-center justify-content-center bg-succes me-1 bg-opacity-10 circle-25 rounded-3">
              <i class="fa-solid fa-location-pin text-success fa-xs "></i>
            </span>
            <span class="d-inline">${contactList[i].address}</span>
          </div>`;
    }
    if (contactList[i].favorite == true) {
      favoriteHtml = `<span class="d-flex align-items-center justify-content-center bg-warning bg-opacity-10 circle-40 rounded-3">
                  <i class="fa-solid fa-star text-warning"></i>
                </span>`;
    }
    if (contactList[i].emrgance == true) {
      emrganceHtml = `<span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3">
                  <i class="fa-solid fa-heart-pulse text-danger"></i>
                </span>`;
      emrganceBadgeHtml = ` <div class="badge bg-danger bg-opacity-10 text-danger fw-semibold">
              <i class="fa-solid fa-heart-pulse text-danger me-1 fa-xs "></i>
              Emergency
            </div>`;
    }
    if (contactList[i].groupSelect != "") {
      groupHtml = `
    <div class="badge bg-primary bg-opacity-10 text-primary fw-semibold">
      ${contactList[i].groupSelect}
    </div>
  `;
    }
    cartona += `<div class="col-md-6 h-100">
      <div class="card border-0 shadow-sm mb-4 rounded-4 transition-3 h-150">
        <div class="card-body text-secondary d-flex flex-column gap-2 ">
          <div class="d-flex align-items-end  gap-2">
            <div class="bg-primary text-light circle-40 rounded-3 d-flex align-items-center justify-content-center">
              ${contactList[i].name.charAt(0).toUpperCase()}
            </div>
            <div class="">
              <h3 class="fw-bold m-0 p-0 fs-6 text-black">${contactList[i].name}</h3>
              <div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
                <span class="d-flex align-items-center justify-content-center bg-primary me-1 bg-opacity-10 circle-25 rounded-3">
                  <i class="fa-solid fa-phone text-primary fa-xs "></i>
                </span>
                <span class="d-inline">${contactList[i].phoneNumber}</span>
              </div>
            </div>
          </div>
          ${emailHtml}
          ${addressHtml}
          <div class="d-flex gap-2">
            ${groupHtml}
           ${emrganceBadgeHtml}
          </div>
        </div>
        <div class="card-footer bg-light border-0">
          <div class="d-flex justify-content-between">
            <div class="d-flex">
              <a href="tel:${contactList[i].phoneNumber}" class="text-decoration-none">
  <span class="d-flex align-items-center justify-content-center bg-succes bg-opacity-10 circle-40 rounded-3">
    <i class="fa-solid fa-phone text-success"></i>
  </span>
</a>
              ${emailIconHtml}
            </div>
            <div class="d-flex">
              <div class="d-flex">
                ${favoriteHtml}
                ${emrganceHtml}
                
              </div>
              <div class="d-flex">
                <span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3"onclick="editContact(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal">
                  <i class="fa-solid fa-pen text-secondary"></i>
                </span>
                <span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3" onclick="deletCntact(${i})">
                  <i class="fa-solid fa-trash text-secondary"></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }
  document.getElementById("viewContact").innerHTML = cartona;
}
function showFavorit() {
  var cartonaF = "";
  var favoriteCount = 0;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite == true) {
      favoriteCount++;
      cartonaF += `<div class="d-flex align-items-end  gap-2">
                   <div class="bg-primary text-light circle-40 rounded-3 d-flex align-items-center justify-content-center">
                ${contactList[i].name.charAt(0).toUpperCase()}
                  </div>
                 <div class="">
              <h3 class="fw-bold m-0 p-0 fs-6 text-black">${contactList[i].name}</h3>
           <div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
      <a href="tel:${contactList[i].phoneNumber}" class="text-decoration-none">
  <span class="d-flex align-items-center justify-content-center bg-primary me-1 bg-opacity-10 circle-25 rounded-3">
    <i class="fa-solid fa-phone text-primary fa-xs"></i>
  </span>
</a>${contactList[i].phoneNumber}</span>
     </div>
    </div>
 </div>`;
    }
  }
  document.getElementById("numberFav").innerHTML =
    `<h2 class="fw-bold m-0 p-0 fs-20">${favoriteCount}</h2>`;
  if (cartonaF == "") {
    document.getElementById("contactFav").innerHTML =
      `<span> No favorites yet</span>`;
  } else {
    document.getElementById("contactFav").innerHTML = cartonaF;
  }
}
function showEmrgence() {
  var contactEmrgnce = "";
  var EmrgnceCount = 0;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emrgance == true) {
      EmrgnceCount++;
      contactEmrgnce += `<div class="d-flex align-items-end  gap-2">
                   <div class="bg-primary text-light circle-40 rounded-3 d-flex align-items-center justify-content-center">
                ${contactList[i].name.charAt(0).toUpperCase()}
                  </div>
                 <div class="">
              <h3 class="fw-bold m-0 p-0 fs-6 text-black">${contactList[i].name}</h3>
           <div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
      <a href="tel:${contactList[i].phoneNumber}" class="text-decoration-none">
  <span class="d-flex align-items-center justify-content-center bg-primary me-1 bg-opacity-10 circle-25 rounded-3">
    <i class="fa-solid fa-phone text-primary fa-xs"></i>
  </span>
</a>${contactList[i].phoneNumber}</span>
     </div>
    </div>
 </div>`;
    }
  }
  document.getElementById("numberEmr").innerHTML =
    `<h2 class="fw-bold m-0 p-0 fs-20">${EmrgnceCount}</h2>`;
  if (contactEmrgnce == "") {
    document.getElementById("contactEmr").innerHTML =
      `<span> No Emergency contacts</span>`;
  } else {
    document.getElementById("contactEmr").innerHTML = contactEmrgnce;
  }
}
function deletCntact(deletIndex) {
  Swal.fire({
    title: "Delete Contact ?!",
    text: `re you sure you want to delete ${contactList[deletIndex].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(deletIndex, 1);

      showContact();
      showFavorit();
      showEmrgence();

      localStorage.setItem("contact", JSON.stringify(contactList));
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "The contact has been deleted successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}
function clearInput() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupSelectInput.value = "";
  notesInput.value = "";
  favoriteInput.checked = false;
  emrganceInput.checked = false;
  fullNameInput.classList.remove("is-valid", "is-invalid");
  phoneNumberInput.classList.remove("is-valid", "is-invalid");
  emailAddressInput.classList.remove("is-valid", "is-invalid");
}
function editContact(index) {
  myIndex = index;
  // console.log(contactList[index].name);
  fullNameInput.value = contactList[index].name;
  phoneNumberInput.value = contactList[index].phoneNumber;
  emailAddressInput.value = contactList[index].emailAddress;
  addressInput.value = contactList[index].address;
  groupSelectInput.value = contactList[index].groupSelect;
  notesInput.value = contactList[index].notes;
  favoriteInput.checked = contactList[index].favorite;
  emrganceInput.checked = contactList[index].emrgance;

  fullNameInput.classList.add("is-valid");
  phoneNumberInput.classList.add("is-valid");
  emailAddressInput.classList.add("is-valid");

  btnSave.classList.add("d-none");
  btnUpdate.classList.remove("d-none");
}
function updateContact() {
  if (!fullNameInput.classList.contains("is-valid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name must contain only letters and spaces (2–50 characters)",
    });
    return;
  }

  if (!phoneNumberInput.classList.contains("is-valid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid Egyptian mobile number",
    });
    return;
  }

  if (
    emailAddressInput.value !== "" &&
    !emailAddressInput.classList.contains("is-valid")
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return;
  }
  contactList[myIndex].name = fullNameInput.value;
  contactList[myIndex].phoneNumber = phoneNumberInput.value;
  contactList[myIndex].emailAddress = emailAddressInput.value;
  contactList[myIndex].address = addressInput.value;
  contactList[myIndex].groupSelect = groupSelectInput.value;
  contactList[myIndex].notes = notesInput.value;
  contactList[myIndex].favorite = favoriteInput.checked;
  contactList[myIndex].emrgance = emrganceInput.checked;
  btnSave.classList.remove("d-none");
  btnUpdate.classList.add("d-none");

  showContact();
  showFavorit();
  showEmrgence();
  clearInput();
  Swal.fire({
    icon: "success",
    title: "Contact Updated",
    text: "The contact has been updated successfully.",
    timer: 1500,
    showConfirmButton: false,
  });
}
function resetFormMode() {
  btnSave.classList.remove("d-none");
  btnUpdate.classList.add("d-none");
  clearInput();
}
function search() {
  var word = searchInp.value;
  var cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].name.toLowerCase().includes(word.toLowerCase())) {
      var emailHtml = "";
      var emailIconHtml = "";
      var addressHtml = "";
      var favoriteHtml = "";
      var emrganceHtml = "";
      var emrganceBadgeHtml = "";
      var groupHtml = "";

      if (contactList[i].emailAddress != "") {
        emailHtml = `<div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
            <span class="d-flex align-items-center justify-content-center bg-primary me-1 bg-opacity-10 circle-25 rounded-3">
              <i class="fa-solid fa-envelope color-purple-100 fa-xs "></i>
            </span>
            <span class="d-inline">${contactList[i].emailAddress}</span>
          </div>`;
        emailIconHtml = `<a href="mailto:${contactList[i].emailAddress}" class="text-decoration-none">
  <span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3">
    <i class="fa-solid fa-envelope color-purple-100"></i>
  </span>
</a>`;
      }
      if (contactList[i].address != "") {
        addressHtml = `<div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
            <span class="d-flex align-items-center justify-content-center bg-succes me-1 bg-opacity-10 circle-25 rounded-3">
              <i class="fa-solid fa-location-pin text-success fa-xs "></i>
            </span>
            <span class="d-inline">${contactList[i].address}</span>
          </div>`;
      }
      if (contactList[i].favorite == true) {
        favoriteHtml = `<span class="d-flex align-items-center justify-content-center bg-warning bg-opacity-10 circle-40 rounded-3">
                  <i class="fa-solid fa-star text-warning"></i>
                </span>`;
      }
      if (contactList[i].emrgance == true) {
        emrganceHtml = `<span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3">
                  <i class="fa-solid fa-heart-pulse text-danger"></i>
                </span>`;
        emrganceBadgeHtml = ` <div class="badge bg-danger bg-opacity-10 text-danger fw-semibold">
              <i class="fa-solid fa-heart-pulse text-danger me-1 fa-xs "></i>
              Emergency
            </div>`;
      }
      if (contactList[i].groupSelect != "") {
        groupHtml = `
    <div class="badge bg-primary bg-opacity-10 text-primary fw-semibold">
      ${contactList[i].groupSelect}
    </div>
  `;
      }
      cartona += `<div class="col-md-6 h-100">
      <div class="card border-0 shadow-sm mb-4 rounded-4 transition-3 h-150">
        <div class="card-body text-secondary d-flex flex-column gap-2 ">
          <div class="d-flex align-items-end  gap-2">
            <div class="bg-primary text-light circle-40 rounded-3 d-flex align-items-center justify-content-center">
              ${contactList[i].name.charAt(0).toUpperCase()}
            </div>
            <div class="">
              <h3 class="fw-bold m-0 p-0 fs-6 text-black">${contactList[i].name}</h3>
              <div class=" fs-10 m-0 p-0 text-secondary d-inline d-flex align-items-center">
                <span class="d-flex align-items-center justify-content-center bg-primary me-1 bg-opacity-10 circle-25 rounded-3">
                  <i class="fa-solid fa-phone text-primary fa-xs "></i>
                </span>
                <span class="d-inline">${contactList[i].phoneNumber}</span>
              </div>
            </div>
          </div>
          ${emailHtml}
          ${addressHtml}
          <div class="d-flex gap-2">
            ${groupHtml}
           ${emrganceBadgeHtml}
          </div>
        </div>
        <div class="card-footer bg-light border-0">
          <div class="d-flex justify-content-between">
            <div class="d-flex">
              <a href="tel:${contactList[i].phoneNumber}" class="text-decoration-none">
  <span class="d-flex align-items-center justify-content-center bg-succes bg-opacity-10 circle-40 rounded-3">
    <i class="fa-solid fa-phone text-success"></i>
  </span>
</a>
              ${emailIconHtml}
            </div>
            <div class="d-flex">
              <div class="d-flex">
                ${favoriteHtml}
                ${emrganceHtml}
                
              </div>
              <div class="d-flex">
                <span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3"onclick="editContact(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal">
                  <i class="fa-solid fa-pen text-secondary"></i>
                </span>
                <span class="d-flex align-items-center justify-content-center bg-purple-100 circle-40 rounded-3" onclick="deletCntact(${i})">
                  <i class="fa-solid fa-trash text-secondary"></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
    }
  }
  if (cartona == "") {
    document.getElementById("viewContact").innerHTML =
      `<div class="d-flex flex-column justify-content-center align-items-center py-5">
                                <div
                                    class="bg-secondary bg-opacity-10 text-light circle-80 rounded-3  d-flex align-items-center justify-content-center">
                                    <i class="fa-solid fa-contact-book text-dark text-opacity-25 fs-4"></i>
                                </div>
                                <h4 class="mt-3">
                                    No contacts found
                                </h4>
                                <p class="text-secondary">
                                    Click "Add Contact" to get started
                                </p>
                            </div>`;
  } else {
    document.getElementById("viewContact").innerHTML = cartona;
  }
}

function valed(ele) {
  var regex = {
    fullName: /^[A-Za-z\u0600-\u06FF]+(?: [A-Za-z\u0600-\u06FF]+)*$/,
    phoneNumber: /^01[0125][0-9]{8}$/,
    emailAddress: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.com$/,
  };
  if (regex[ele.id].test(ele.value) == true) {
    ele.classList.add("is-valid");
    ele.classList.remove("is-invalid");
    ele.nextElementSibling.classList.add("d-none");
  } else {
    ele.classList.add("is-invalid");
    ele.classList.remove("is-valid");
    ele.nextElementSibling.classList.remove("d-none");
  }
}
