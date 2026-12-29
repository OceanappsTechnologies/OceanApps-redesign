const institutions = [
  {
    name: "PYDAH College of Engineering",
    logo: "../assets/institutions/pydah.png",
  },
  {
    name: "SIET",
    logo: "../assets/institutions/siet.png",
  },
  {
    name: "WISE",
    logo: "../assets/institutions/wise.jpg",
  },
  {
    name: "VSM",
    logo: "../assets/institutions/vsmlogo.png",
  },
  {
    name: "SDC",
    logo: "../assets/institutions/sdc.jpg",
  },
  {
    name: "GVT Degree & RVPM",
    logo: "../assets/institutions/gvt%20degree%20rvpm.jpeg",
  },
];

const trustTrack = document.getElementById("trustTrack");

function createTrustGroup(isDuplicate = false) {
  const group = document.createElement("div");

  group.className = "trust-group";

  if (isDuplicate) {
    group.setAttribute("aria-hidden", "true");
  }

  institutions.forEach((institution) => {
    const logoWrapper = document.createElement("div");
    logoWrapper.className = "trust-logo";

    const img = document.createElement("img");

    img.src = institution.logo;
    img.alt = isDuplicate ? "" : institution.name;
    img.loading = "lazy";

    logoWrapper.appendChild(img);
    group.appendChild(logoWrapper);
  });

  return group;
}

// Original logo group
trustTrack.appendChild(createTrustGroup());

// Duplicate group for infinite scrolling
trustTrack.appendChild(createTrustGroup(true));