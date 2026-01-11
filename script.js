// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const navLinks = document.getElementById("navLinks")

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active")
})

// Close mobile menu when a link is clicked
const navLinkElements = document.querySelectorAll(".nav-link")
navLinkElements.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active")
  })
})

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Contact Form Submission
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    }

    // Log form data (replace with actual backend integration)
    console.log("Form submitted:", data)

    // Show success message
    const submitBtn = this.querySelector('button[type="submit"]')
    const originalText = submitBtn.textContent
    submitBtn.textContent = "Message Sent!"
    submitBtn.disabled = true

    // Reset form
    this.reset()

    // Restore button after 3 seconds
    setTimeout(() => {
      submitBtn.textContent = originalText
      submitBtn.disabled = false
    }, 3000)

    // Optional: Send to backend using fetch
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(data)
    // })
    // .then(response => response.json())
    // .then(data => console.log('Success:', data))
    // .catch((error) => console.error('Error:', error));
  })
}

// Enquire Now button functionality
const enquireButtons = document.querySelectorAll(".product-card .btn-small")
enquireButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault()
    const productName = this.parentElement.querySelector("h3").textContent
    const phone = "+919063807338"
    const message = `Hi, I am interested in ${productName}. Can you provide more details?`
    const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  })
})

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "slideUp 0.6s ease forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".product-card, .feature-card, .service-card").forEach((el) => {
  observer.observe(el)
})

// Sticky navbar shadow
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 10) {
    navbar.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.15)"
  } else {
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
  }
})
