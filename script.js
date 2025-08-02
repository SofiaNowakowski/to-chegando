// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active")
      hamburger.classList.toggle("active")
    })
  }

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Password toggle functionality
  const togglePasswordBtns = document.querySelectorAll(".toggle-password")
  togglePasswordBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const input = this.parentElement.querySelector("input")
      const icon = this.querySelector("i")

      if (input.type === "password") {
        input.type = "text"
        icon.classList.remove("fa-eye")
        icon.classList.add("fa-eye-slash")
      } else {
        input.type = "password"
        icon.classList.remove("fa-eye-slash")
        icon.classList.add("fa-eye")
      }
    })
  })

  // Form validation
  const forms = document.querySelectorAll("form")
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault()

      // Basic validation
      const requiredFields = form.querySelectorAll("[required]")
      let isValid = true

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          isValid = false
          field.style.borderColor = "#ef4444"
        } else {
          field.style.borderColor = "#e5e7eb"
        }
      })

      if (isValid) {
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]')
        const originalText = submitBtn.innerHTML

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...'
        submitBtn.disabled = true

        setTimeout(() => {
          alert("Formulário enviado com sucesso!")
          submitBtn.innerHTML = originalText
          submitBtn.disabled = false
          form.reset()
        }, 2000)
      }
    })
  })

  // Sidebar toggle for mobile
  const sidebarToggle = document.querySelector(".sidebar-toggle")
  const sidebar = document.querySelector(".sidebar")

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active")
    })
  }

  // Ride type selection
  const rideTypes = document.querySelectorAll(".ride-type")
  rideTypes.forEach((type) => {
    type.addEventListener("click", function () {
      rideTypes.forEach((t) => t.classList.remove("active"))
      this.classList.add("active")
    })
  })

  // Location swap functionality
  const swapBtn = document.querySelector(".swap-locations")
  if (swapBtn) {
    swapBtn.addEventListener("click", () => {
      const fromInput = document.querySelector(".location-group:first-child input")
      const toInput = document.querySelector(".location-group:last-child input")

      if (fromInput && toInput) {
        const temp = fromInput.value
        fromInput.value = toInput.value
        toInput.value = temp
      }
    })
  }

  // Current location button
  const locationBtns = document.querySelectorAll(".location-btn")
  locationBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const input = this.parentElement.querySelector("input")

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            input.value = "Sua localização atual"
          },
          (error) => {
            alert("Não foi possível obter sua localização")
          },
        )
      } else {
        alert("Geolocalização não é suportada neste navegador")
      }
    })
  })

  // Notification handling
  const notificationBtn = document.querySelector(".notification-btn")
  if (notificationBtn) {
    notificationBtn.addEventListener("click", () => {
      alert("Você tem 3 notificações não lidas")
    })
  }

  // Auto-hide alerts/messages
  const alerts = document.querySelectorAll(".alert")
  alerts.forEach((alert) => {
    setTimeout(() => {
      alert.style.opacity = "0"
      setTimeout(() => {
        alert.remove()
      }, 300)
    }, 5000)
  })

  // Animate stats on scroll
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-item h3")
        statNumbers.forEach((stat) => {
          const finalValue = stat.textContent
          const numericValue = Number.parseInt(finalValue.replace(/\D/g, ""))

          if (numericValue) {
            animateNumber(stat, 0, numericValue, finalValue)
          }
        })
      }
    })
  }, observerOptions)

  const statsSection = document.querySelector(".stats")
  if (statsSection) {
    observer.observe(statsSection)
  }

  function animateNumber(element, start, end, finalText) {
    const duration = 2000
    const increment = end / (duration / 16)
    let current = start

    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        element.textContent = finalText
        clearInterval(timer)
      } else {
        element.textContent = Math.floor(current).toLocaleString()
      }
    }, 16)
  }
})

// Service Worker Registration (for PWA functionality)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("ServiceWorker registration successful")
      })
      .catch((err) => {
        console.log("ServiceWorker registration failed")
      })
  })
}

// Add to home screen prompt
let deferredPrompt
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault()
  deferredPrompt = e

  // Show install button or banner
  const installBtn = document.querySelector(".install-btn")
  if (installBtn) {
    installBtn.style.display = "block"
    installBtn.addEventListener("click", () => {
      deferredPrompt.prompt()
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === "accepted") {
          console.log("User accepted the install prompt")
        }
        deferredPrompt = null
      })
    })
  }
})
