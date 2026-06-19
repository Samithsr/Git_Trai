$(function () {

  /* ===== SIDEBAR ACCORDION ===== */
  $('.nav-group-label').on('click', function () {
    var $group = $(this).closest('.nav-group');
    $group.toggleClass('open');
  });

  /* ===== MOBILE MENU ===== */
  $('#mobileMenuBtn').on('click', function () {
    $('#sidebar').addClass('mobile-open');
    $('#overlay').addClass('show');
  });
  $('#overlay, #sidebarClose').on('click', function () {
    $('#sidebar').removeClass('mobile-open');
    $('#overlay').removeClass('show');
  });

  /* ===== PASSWORD TOGGLE ===== */
  $('.toggle-pass').on('click', function () {
    var targetId = $(this).data('target');
    var $input = $('#' + targetId);
    var isHidden = $input.attr('type') === 'password';
    $input.attr('type', isHidden ? 'text' : 'password');
    $(this).toggleClass('hide-eye', !isHidden).toggleClass('show-eye', isHidden);
  });

  /* ===== VALIDATION HELPERS ===== */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function setError($input, $err, msg) {
    $input.removeClass('valid').addClass('error');
    $err.text(msg).addClass('show');
  }

  function clearError($input, $err) {
    $input.removeClass('error').addClass('valid');
    $err.removeClass('show');
  }

  function validateField($input) {
    var id = $input.attr('id');
    var val = $input.val().trim();
    var $err = $('#err-' + id);
    var ok = true;

    if (id === 'firstName') {
      if (!val) { setError($input, $err, 'First name is required.'); ok = false; }
      else clearError($input, $err);
    } else if (id === 'lastName') {
      if (!val) { setError($input, $err, 'Last name is required.'); ok = false; }
      else clearError($input, $err);
    } else if (id === 'emailAddress') {
      if (!val) { setError($input, $err, 'Email address is required.'); ok = false; }
      else if (!isValidEmail(val)) { setError($input, $err, 'Please enter a valid email address.'); ok = false; }
      else clearError($input, $err);
    } else if (id === 'password') {
      if (!val) { setError($input, $err, 'Password is required.'); ok = false; }
      else if (val.length < 6) { setError($input, $err, 'Password must be at least 6 characters.'); ok = false; }
      else clearError($input, $err);
      // Re-validate confirm if it has a value
      var $conf = $('#confirmPassword');
      if ($conf.val().trim()) validateField($conf);
    } else if (id === 'confirmPassword') {
      var pw = $('#password').val();
      if (!val) { setError($input, $err, 'Please confirm your password.'); ok = false; }
      else if (val !== pw) { setError($input, $err, 'Passwords do not match.'); ok = false; }
      else clearError($input, $err);
    }
    return ok;
  }

  /* Live validation on blur */
  $('.form-control').on('blur', function () {
    validateField($(this));
  });

  /* Live typing feedback for confirm password */
  $('#confirmPassword').on('input', function () {
    if ($(this).val().length > 0) validateField($(this));
  });

  /* ===== FORM SUBMIT ===== */
  $('#addUserForm').on('submit', function (e) {
    e.preventDefault();
    var valid = true;
    $('.form-control').each(function () {
      if (!validateField($(this))) valid = false;
    });
    if (valid) {
      $('#successMsg').addClass('show');
      // Reset form after short delay
      setTimeout(function () {
        $('#addUserForm')[0].reset();
        $('.form-control').removeClass('valid error');
        $('.field-error').removeClass('show');
        $('#successMsg').removeClass('show');
      }, 3000);
    }
  });

});
