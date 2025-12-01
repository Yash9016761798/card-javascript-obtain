const users = [
    {
      fullName: "Aarav Sharma",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      profession: "Frontend Developer",
      description:
        "Aarav is a frontend developer who loves building clean, responsive UI with HTML, CSS, and JavaScript.",
      tags: ["JavaScript", "React", "CSS", "UI/UX"]
    },
    {
      fullName: "Sara Khan",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      profession: "Data Analyst",
      description:
        "Sara works with data to find patterns and insights using Python, SQL, and visualization tools.",
      tags: ["Python", "SQL", "Power BI", "Analytics"]
    },
    {
      fullName: "Rohan Desai",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      profession: "Backend Engineer",
      description:
        "Rohan designs and builds APIs and server-side logic with Node.js and databases.",
      tags: ["Node.js", "Express", "MongoDB", "APIs"]
    },
    {
      fullName: "Priya Patel",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      profession: "UI/UX Designer",
      description:
        "Priya focuses on creating user-friendly experiences and beautiful interfaces.",
      tags: ["Figma", "Wireframing", "Prototyping", "Design Systems"]
    }
    
  ];
  
  var sum = ''
  users.forEach(function (elem){
    sum = sum + `<div class="card">

   <img src="${elem.image}" alt="">
   <h1>${elem.fullName}</h1>
   <p>${elem.description}</p>
   <button>Follow</button>
   
    </div>`
  })
  var main = document.querySelector('main')
  main.innerHTML = sum