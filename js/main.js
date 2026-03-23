const trainingBtn = document.getElementById("trainingBtn");
const training = document.getElementById("training");
const universityBtn = document.getElementById("universityBtn");
const university = document.getElementById("university");
const cancelBtn = document.getElementById("cancelBtn");

trainingBtn.onclick = () => {
  trainingBtn.classList.add("active");
  training.classList.add("active");
  universityBtn.setAttribute("disabled", true);
  cancelBtn.removeAttribute("disabled");
  let item2 = document.getElementById("uniType2");
  item2.innerHTML = trainingBtn.innerHTML;
  const inputAus = document.querySelector(`input[name="ausbildung"]`);
  if (inputAus.value === "" || posSelect.value === "0") {
    jobVal.setAttribute("disabled", true);
  } else {
    jobVal.removeAttribute("disabled");
  }
};
universityBtn.onclick = () => {
  universityBtn.classList.add("active");
  university.classList.add("active");
  trainingBtn.setAttribute("disabled", true);
  cancelBtn.removeAttribute("disabled");
  let item2 = document.getElementById("uniType2");
  item2.innerHTML = universityBtn.innerHTML;
  const inputs = document.querySelectorAll(`input[name="abschluss"]`);
  const inputStud = document.querySelector(`input[name="studiengang"]`);
  let inputsVal = false;
  inputs.forEach((input) => {
    if (input.checked === false) {
      inputsVal = true;
    }
  });
  if (inputsVal || inputStud.value === "" || posSelect.value === "0") {
    jobVal.setAttribute("disabled", true);
  } else {
    jobVal.removeAttribute("disabled");
  }
};

cancelBtn.addEventListener("click", function () {
  const uniField = university.querySelector(".input__outer");
  const uniFieldInput = uniField.querySelector("input");
  const inputs = document.querySelectorAll(`input[name="abschluss"]`);
  const inputAus = document.querySelector(`input[name="ausbildung"]`);
  let item = document.getElementById("uniType");
  let item2 = document.getElementById("uniType2");

  trainingBtn.classList.remove("active");
  training.classList.remove("active");
  universityBtn.removeAttribute("disabled");
  cancelBtn.setAttribute("disabled", true);

  universityBtn.classList.remove("active");
  university.classList.remove("active");
  trainingBtn.removeAttribute("disabled");

  uniField.classList.add("hidden");
  uniFieldInput.value = "";
  inputs.forEach((input) => {
    input.checked = false;
  });

  inputAus.value = "";
  item.innerHTML = "";
  item2.innerHTML = "";
});
// if Initiativbewerbung is selected
const posSelect = document.getElementById("posSelect");
const addInputs = document.getElementById("addInputs");
const jobVal = document.querySelector(".jobVal");

if (posSelect) {
  if (posSelect.value === "0") {
    jobVal.setAttribute("disabled", true);
  } else {
    jobVal.removeAttribute("disabled");
  }
  const titles = document.querySelectorAll(".myTitle");
  posSelect.onchange = () => {
    if (posSelect.value === "0") {
      jobVal.setAttribute("disabled", true);
    } else {
      jobVal.removeAttribute("disabled");
    }
    if (posSelect.value == "Initiativbewerbung") {
      addInputs.classList.add("active");
      posSelect.parentElement.classList.add("RemText");
    } else {
      addInputs.classList.remove("active");
      posSelect.parentElement.classList.remove("RemText");
    }
    titles.forEach((item) => {
      const InnerText = item.querySelector("h6");
      InnerText.innerHTML = posSelect.value;
    });
  };
}
const inputAus = document.querySelector(`input[name="ausbildung"]`);

inputAus.onkeyup = () => {
  const dataValue = inputAus.getAttribute("data-value");
  let item = document.getElementById(dataValue);

  if (inputAus.value === "" || posSelect.value === "0") {
    jobVal.setAttribute("disabled", true);
  } else {
    jobVal.removeAttribute("disabled");
  }
  item.innerHTML = inputAus.value;
};
// show university field input
const uniRadiosWrapper = university.querySelector(".uappContent__radios");
const uniRadios = uniRadiosWrapper.querySelectorAll("input");
const uniField = university.querySelector(".input__outer");
const uniFieldInput = uniField.querySelector("input");

uniFieldInput.onkeyup = () => {
  const dataValue = uniFieldInput.getAttribute("data-value");
  let item = document.getElementById(dataValue);
  let text = "";
  let inputsVal = true;

  uniRadios.forEach((uniRadio) => {
    let itemvalue = uniRadio.parentElement.querySelector("span");
    if (uniRadio.checked) {
      text = itemvalue.innerHTML;
      inputsVal = false;
    }
  });
  if (inputsVal || uniFieldInput.value === "" || posSelect.value === "0") {
    jobVal.setAttribute("disabled", true);
  } else {
    jobVal.removeAttribute("disabled");
  }
  item.innerHTML = text + ", " + uniFieldInput.value;
};
// radios displayed
const uappContent__radios = document.querySelectorAll(".uappContent__radios");
uappContent__radios.forEach((radioWrapper) => {
  const radioInputs = radioWrapper.querySelectorAll("input");
  radioInputs.forEach((radioInput) => {
    const dataValue = radioInput.getAttribute("data-value");
    let item = document.getElementById(dataValue);
    let itemValue = radioInput.parentElement.querySelector("span");
    radioInput.addEventListener("change", function () {
      if (radioInput.checked) {
        if (dataValue === "uniType") {
          uniField.classList.remove("hidden");
          item.innerHTML = itemValue.innerHTML + ", " + uniFieldInput.value;
        } else {
          item.innerHTML = itemValue.innerHTML;
        }
      }
    });
  });
});

// date input
const datePick = document.getElementById("datePick");
if (datePick) {
  const dataValue = datePick.getAttribute("data-value");
  let item = document.getElementById(dataValue);
  datePick.onchange = () => {
    datePick.parentElement.classList.add("active");

    item.innerHTML = datePick.value;
  };
}

const fileInpVal = document.querySelector(".fileInpVal");

// show file name on uploads
const uploadWrapper = document.getElementById("uploadWrapper");
const upploadInputs = uploadWrapper.querySelectorAll("input");

upploadInputs.forEach((upploadInput) => {
  const dataValue = upploadInput.getAttribute("data-value");
  let item = document.getElementById(dataValue);
  if (upploadInput.classList.contains("cvInput")) {
    if (upploadInput.value == "") {
      fileInpVal.setAttribute("disabled", true);
    } else {
      fileInpVal.removeAttribute("disabled");
    }
  }
  upploadInput.onchange = (e) => {
    if (e.target.files[0] !== undefined) {
      upploadInput.parentElement.classList.add("active");
      item.innerHTML = e.target.files[0].name;
    }
    if (upploadInput.classList.contains("cvInput")) {
      if (e.target.files[0] !== undefined) {
        fileInpVal.removeAttribute("disabled");
      } else {
        fileInpVal.setAttribute("disabled", true);
      }
    }
  };
});

const stepBtns = document.querySelectorAll(".stepBtn");
const steps = document.querySelectorAll(".uappContent");
const emailValInp = document.querySelector(".emailVal");
stepBtns.forEach((stepBtn) => {
  stepBtn.onclick = () => {
    if (stepBtn.classList.contains("inpVal")) {
      if (validateEmail(emailValInp.value)) {
        emailValInp.parentElement.classList.remove("error");
      } else {
        emailValInp.parentElement.classList.add("error");
        return;
      }
    }

    let id = stepBtn.getAttribute("data-tab");
    let currentStep = document.querySelector(id);
    currentStep.classList.add("active");

    window.scrollTo(0, 0);

    steps.forEach((step) => {
      if (step !== currentStep) {
        if (step.classList.contains("active")) {
          step.classList.remove("active");
        }
      }
    });
  };
});
// new added
const validateEmail = (email) => {
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,15}$/;
  return emailRegex.test(String(email).toLowerCase());
};
const requiredInputs = document.querySelectorAll(".requiredInput");
const inpValBtn = document.querySelector(".inpVal");
let arr = [false, false, false];
if (arr.find((item) => item === false) === false) {
  inpValBtn.setAttribute("disabled", true);
} else {
  inpValBtn.removeAttribute("disabled");
}
for (let i = 0; i < requiredInputs.length; i++) {
  const requiredInput = requiredInputs[i];
  requiredInput.addEventListener("keyup", function (e) {
    if (requiredInput.classList.contains("emailVal")) {
      if (validateEmail(emailValInp.value)) {
        emailValInp.parentElement.classList.remove("error");
      }
    }
    if (e.target.value === "") {
      arr[i] = false;
      if (arr.find((item) => item === false) === false) {
        inpValBtn.setAttribute("disabled", true);
      } else {
        inpValBtn.removeAttribute("disabled");
      }
    } else {
      arr[i] = true;
      if (arr.find((item) => item === false) === false) {
        inpValBtn.setAttribute("disabled", true);
      } else {
        inpValBtn.removeAttribute("disabled");
      }
    }
  });
}
const personalSels = document.querySelectorAll(".personalSel");
personalSels.forEach((personalSel) => {
  const dataValue = personalSel.getAttribute("data-value");
  let item = document.getElementById(dataValue);
  personalSel.addEventListener("change", (e) => {
    item.innerHTML = e.target.value;
  });
});
const personalInps = document.querySelectorAll(".personalInp");
personalInps.forEach((personalInp) => {
  const dataValue = personalInp.getAttribute("data-value");
  let item = document.getElementById(dataValue);
  personalInp.addEventListener("change", (e) => {
    item.innerHTML = e.target.value;
  });
});

document.getElementById("appform").addEventListener("submit", function (e) {
  e.preventDefault();
  const formData = new FormData(this);
  let output = "Formulardaten:\n";
  for (let [key, value] of formData.entries()) {
    if (key === "CVFile") {
      output += `${key}: File name:${value.name}, File:${value}\n`;
    } else if (key === "coverLetterFile") {
      output += `${key}: File name:${value.name}, File:${value}\n`;
    } else if (key === "certificatesFile") {
      output += `${key}: File name:${value.name}, File:${value}\n`;
    } else if (key === "moreFiles") {
      output += `${key}: File name:${value.name}, File:${value}\n`;
    } else {
      output += `${key}: ${value === "" ? null : value}\n`;
    }
  }
  alert(output);
  console.log(output);
});
