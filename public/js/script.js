// Built-Flow — Client-side JavaScript

// ── Form validation (works without Bootstrap CSS) ──────────────────────────
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        // Highlight invalid fields
        form.querySelectorAll(':invalid').forEach(field => {
          field.classList.add('border-red-400', 'ring-2', 'ring-red-200');
        });
      }
      form.classList.add('was-validated');
    }, false);
  });

  // Remove red border on fix
  document.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('input', () => {
      if (field.checkValidity()) {
        field.classList.remove('border-red-400', 'ring-2', 'ring-red-200');
      }
    });
  });
})();

// ── Mobile menu toggle ──────────────────────────────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-xmark');
    }
  });
}

// ── Inventory dropdown toggle ──────────────────────────────────────────────
const invBtn = document.getElementById('inv-dropdown-btn');
const invMenu = document.getElementById('inv-dropdown-menu');
if (invBtn && invMenu) {
  invBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    invMenu.classList.toggle('hidden');
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!invBtn.contains(e.target)) {
      invMenu.classList.add('hidden');
    }
  });
}

// ── Role card visual selection ─────────────────────────────────────────────
document.querySelectorAll('input[name="role"]').forEach(radio => {
  const label = radio.closest('label');
  if (!label) return;
  radio.addEventListener('change', () => {
    // Reset all
    document.querySelectorAll('input[name="role"]').forEach(r => {
      const l = r.closest('label');
      if (l) {
        l.classList.remove('border-orange-500', 'bg-orange-50', 'ring-2', 'ring-orange-200');
        l.classList.add('border-gray-200');
      }
    });
    // Highlight selected
    label.classList.add('border-orange-500', 'bg-orange-50', 'ring-2', 'ring-orange-200');
    label.classList.remove('border-gray-200');
  });
  // Init: highlight checked
  if (radio.checked) {
    label.classList.add('border-orange-500', 'bg-orange-50', 'ring-2', 'ring-orange-200');
    label.classList.remove('border-gray-200');
  }
});
