// ================= DATE & TIME =================

function updateDateTime() {

  const now = new Date();

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  };

  const date =
    now.toLocaleDateString("en-US", options);

  const time =
    now.toLocaleTimeString("en-US");

  const datetime =
    document.getElementById("datetime");

  if (datetime) {

    datetime.innerText =
      date + " | " + time;

  }

}

updateDateTime();

setInterval(updateDateTime, 1000);


// ================= PROJECTS =================

const projectsContainer =
  document.getElementById("projects-container");

if (projectsContainer) {

  const projects = [

    {
      title: "AgriHub",
      desc: "Agriculture-based platform with modern UI.",
      github: "https://github.com/khushi-apu/AgriHub",
      live: "https://curious-tulumba-8b6da3.netlify.app/"
    },

    {
      title: "Liberation War 1971",
      desc: "Historical project about Bangladesh independence.",
      github: "https://github.com/khushi-apu/Liberation-War-1971",
      live: null
    },

    {
      title: "Rinterio",
      desc: "Interactive JS + Tailwind project.",
      github: null,
      live: "https://khushi-apu.github.io/programming-_hero_assignment_3/"
    },

    {
      title: "Donate Bangladesh",
      desc: "Donation system using JavaScript DOM.",
      github: null,
      live: "https://khushi-apu.github.io/Donate_Bangladesh-by-using-JavaScript-Dom-Tailwind_CSS-daisyUI-raw_CSS-/"
    },

    {
      title: "BPL Cricket App",
      desc: "Dream team builder web app.",
      github: null,
      live: "https://bpl-cricket_assemble_your_dream.surge.sh/"
    }

  ];

  projects.forEach(project => {

    const card = document.createElement("div");

    card.className =
      "bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl hover:scale-105 transition duration-300";

    card.innerHTML = `
      <h3 class="text-xl font-semibold mb-2">
        ${project.title}
      </h3>

      <p class="text-gray-400 text-sm mb-4">
        ${project.desc}
      </p>

      <div class="flex gap-4">

        ${project.github
          ? `
          <a href="${project.github}"
             target="_blank"
             class="text-blue-400 hover:underline text-sm">
             GitHub
          </a>
          `
          : ""
        }

        ${project.live
          ? `
          <a href="${project.live}"
             target="_blank"
             class="text-green-400 hover:underline text-sm">
             Live
          </a>
          `
          : ""
        }

      </div>
    `;

    projectsContainer.appendChild(card);

  });

}


// ================= CONTACT FORM =================

const contactForm =
  document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
      document.getElementById("name").value.trim();

    const email =
      document.getElementById("email").value.trim();

    const message =
      document.getElementById("message").value.trim();

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {

      alert("Name is required");
      return;

    }

    if (email === "") {

      alert("Email is required");
      return;

    }

    if (!emailPattern.test(email)) {

      alert("Enter valid email");
      return;

    }

    if (message === "") {

      alert("Message is required");
      return;

    }

    alert("Message sent successfully!");

    contactForm.reset();

  });

}


// ================= MODAL =================

function openModal() {

  const modal =
    document.getElementById("modal");

  if (modal) {

    modal.classList.remove("hidden");

  }

}

function closeModal() {

  const modal =
    document.getElementById("modal");

  if (modal) {

    modal.classList.add("hidden");

  }

}