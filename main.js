const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.getElementById("nav-menu");
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");
const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-todo-btn");
const todoList = document.getElementById("todo-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");
const imageUrlInput = document.getElementById("image-url-input");
const imageCaptionInput = document.getElementById("image-caption-input");
const addImageBtn = document.getElementById("add-image-btn");
const galleryGrid = document.getElementById("gallery-grid");
const imageModal = document.getElementById("image-modal");
const modalImage = document.getElementById("modal-image");
const modalCaption = document.getElementById("modal-caption");
const closeModal = document.querySelector(".close-modal");

// Application State
let todos = [];
let currentFilter = "all";
let images = [];

// Initialize Application
document.addEventListener("DOMContentLoaded", function () {
  initializeNavigation();
  initializeContactForm();
  initializeTodoList();
  initializeImageGallery();
  loadDefaultImages();
});

// ==================== NAVIGATION ====================
function initializeNavigation() {
  // Mobile menu toggle
  mobileMenu.addEventListener("click", function () {
    navMenu.classList.toggle("active");
    mobileMenu.classList.toggle("active");
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Close mobile menu if open
        navMenu.classList.remove("active");
        mobileMenu.classList.remove("active");
      }
    });
  });
}

// ==================== CONTACT FORM ====================
function initializeContactForm() {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateForm()) {
      showSuccessMessage();
      resetForm();
    }
  });

  // Real-time validation
  const inputs = contactForm.querySelectorAll("input, select, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => clearErrors(input));
  });
}

function validateForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  let isValid = true;

  // Name validation
  if (!name.value.trim()) {
    showError("name-error", "Full name is required");
    name.classList.add("error");
    isValid = false;
  } else if (name.value.trim().length < 2) {
    showError("name-error", "Name must be at least 2 characters");
    name.classList.add("error");
    isValid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    showError("email-error", "Email address is required");
    email.classList.add("error");
    isValid = false;
  } else if (!emailRegex.test(email.value)) {
    showError("email-error", "Please enter a valid email address");
    email.classList.add("error");
    isValid = false;
  }

  // Phone validation (optional but if provided, should be valid)
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  if (phone.value.trim() && !phoneRegex.test(phone.value.replace(/\s/g, ""))) {
    showError("phone-error", "Please enter a valid phone number");
    phone.classList.add("error");
    isValid = false;
  }

  // Subject validation
  if (!subject.value) {
    showError("subject-error", "Please select a subject");
    subject.classList.add("error");
    isValid = false;
  }

  // Message validation
  if (!message.value.trim()) {
    showError("message-error", "Message is required");
    message.classList.add("error");
    isValid = false;
  } else if (message.value.trim().length < 10) {
    showError("message-error", "Message must be at least 10 characters");
    message.classList.add("error");
    isValid = false;
  }

  return isValid;
}

function validateField(field) {
  const fieldName = field.name;
  const value = field.value.trim();

  clearErrors(field);

  switch (fieldName) {
    case "name":
      if (!value) {
        showError("name-error", "Full name is required");
        field.classList.add("error");
      } else if (value.length < 2) {
        showError("name-error", "Name must be at least 2 characters");
        field.classList.add("error");
      }
      break;
    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        showError("email-error", "Email address is required");
        field.classList.add("error");
      } else if (!emailRegex.test(value)) {
        showError("email-error", "Please enter a valid email address");
        field.classList.add("error");
      }
      break;
    case "phone":
      const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
      if (value && !phoneRegex.test(value.replace(/\s/g, ""))) {
        showError("phone-error", "Please enter a valid phone number");
        field.classList.add("error");
      }
      break;
    case "subject":
      if (!value) {
        showError("subject-error", "Please select a subject");
        field.classList.add("error");
      }
      break;
    case "message":
      if (!value) {
        showError("message-error", "Message is required");
        field.classList.add("error");
      } else if (value.length < 10) {
        showError("message-error", "Message must be at least 10 characters");
        field.classList.add("error");
      }
      break;
  }
}

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearErrors(field) {
  const errorElement = document.getElementById(field.name + "-error");
  if (errorElement) {
    errorElement.textContent = "";
  }
  field.classList.remove("error");
}

function showSuccessMessage() {
  successMessage.classList.add("show");
  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 5000);
}

function resetForm() {
  contactForm.reset();
  const errorMessages = contactForm.querySelectorAll(".error-message");
  errorMessages.forEach((error) => (error.textContent = ""));
  const errorFields = contactForm.querySelectorAll(".error");
  errorFields.forEach((field) => field.classList.remove("error"));
}

// ==================== TODO LIST ====================
function initializeTodoList() {
  addTodoBtn.addEventListener("click", addTodo);
  todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTodo();
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      currentFilter = this.getAttribute("data-filter");
      renderTodos();
    });
  });

  clearCompletedBtn.addEventListener("click", clearCompleted);
  updateTodoStats();
}

function addTodo() {
  const text = todoInput.value.trim();
  if (text) {
    const todo = {
      id: Date.now(),
      text: text,
      completed: false,
      createdAt: new Date(),
    };
    todos.push(todo);
    todoInput.value = "";
    renderTodos();
    updateTodoStats();
  }
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
  updateTodoStats();
}

function toggleTodo(id) {
  const todo = todos.find((todo) => todo.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    renderTodos();
    updateTodoStats();
  }
}

function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  renderTodos();
  updateTodoStats();
}

function renderTodos() {
  let filteredTodos = todos;

  switch (currentFilter) {
    case "completed":
      filteredTodos = todos.filter((todo) => todo.completed);
      break;
    case "pending":
      filteredTodos = todos.filter((todo) => !todo.completed);
      break;
    default:
      filteredTodos = todos;
  }

  todoList.innerHTML = "";

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;
    li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${
              todo.completed ? "checked" : ""
            } 
                   onchange="toggleTodo(${todo.id})">
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${
              todo.id
            })">Delete</button>
        `;
    todoList.appendChild(li);
  });
}

function updateTodoStats() {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  document.getElementById("total-tasks").textContent = total;
  document.getElementById("completed-tasks").textContent = completed;
  document.getElementById("pending-tasks").textContent = pending;
}

// ==================== IMAGE GALLERY ====================
function initializeImageGallery() {
  addImageBtn.addEventListener("click", addImage);
  imageUrlInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addImage();
    }
  });

  // Modal event listeners
  closeModal.addEventListener("click", closeImageModal);
  imageModal.addEventListener("click", function (e) {
    if (e.target === imageModal) {
      closeImageModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && imageModal.classList.contains("show")) {
      closeImageModal();
    }
  });
}

function addImage() {
  const url = imageUrlInput.value.trim();
  const caption = imageCaptionInput.value.trim();

  if (url && isValidImageUrl(url)) {
    const image = {
      id: Date.now(),
      url: url,
      caption: caption || "No caption provided",
      addedAt: new Date(),
    };

    // Test if image loads before adding
    const testImg = new Image();
    testImg.onload = function () {
      images.push(image);
      renderImages();
      updateImageCount();
      imageUrlInput.value = "";
      imageCaptionInput.value = "";
    };
    testImg.onerror = function () {
      alert("Failed to load image. Please check the URL and try again.");
    };
    testImg.src = url;
  } else {
    alert("Please enter a valid image URL");
  }
}

function isValidImageUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

function removeImage(id) {
  images = images.filter((img) => img.id !== id);
  renderImages();
  updateImageCount();
}

function renderImages() {
  galleryGrid.innerHTML = "";

  images.forEach((image) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.innerHTML = `
            <img src="${image.url}" alt="${escapeHtml(
      image.caption
    )}" onclick="openImageModal('${image.url}', '${escapeHtml(
      image.caption
    )}')">
            <button class="gallery-remove" onclick="removeImage(${
              image.id
            })">&times;</button>
            <div class="gallery-caption">${escapeHtml(image.caption)}</div>
        `;
    galleryGrid.appendChild(div);
  });
}

function updateImageCount() {
  document.getElementById("image-count").textContent = images.length;
}

function openImageModal(url, caption) {
  modalImage.src = url;
  modalCaption.textContent = caption;
  imageModal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeImageModal() {
  imageModal.classList.remove("show");
  document.body.style.overflow = "auto";
}

function loadDefaultImages() {
  const defaultImages = [
    {
      id: 1,
      url: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Beautiful mountain landscape",
      addedAt: new Date(),
    },
    {
      id: 2,
      url: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Serene lake view",
      addedAt: new Date(),
    },
    {
      id: 3,
      url: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "City skyline at night",
      addedAt: new Date(),
    },
    {
      id: 4,
      url: "https://images.pexels.com/photos/1308881/pexels-photo-1308881.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Forest pathway",
      addedAt: new Date(),
    },
  ];

  images = defaultImages;
  renderImages();
  updateImageCount();
}

// ==================== UTILITY FUNCTIONS ====================
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, function (m) {
    return map[m];
  });
}

// Make functions global for onclick handlers
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;
window.removeImage = removeImage;
window.openImageModal = openImageModal;

// Performance optimization: Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Add some sample todos for demonstration
setTimeout(() => {
  if (todos.length === 0) {
    const sampleTodos = [
      "Learn HTML basics and semantic markup",
      "Master CSS Flexbox and Grid layouts",
      "Practice JavaScript DOM manipulation",
      "Build responsive web applications",
    ];

    sampleTodos.forEach((text, index) => {
      todos.push({
        id: Date.now() + index,
        text: text,
        completed: index < 2,
        createdAt: new Date(),
      });
    });

    renderTodos();
    updateTodoStats();
  }
}, 1000);

// Smooth scrolling polyfill for older browsers
if (!("scrollBehavior" in document.documentElement.style)) {
  import(
    "https://cdn.jsdelivr.net/npm/smooth-scroll@16.1.3/dist/smooth-scroll.polyfills.min.js"
  ).then(() => {
    new SmoothScroll('a[href*="#"]');
  });
}
