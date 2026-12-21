  

  
  function goTo(id){
    const el = document.getElementById(id);
    if(el){ el.scrollIntoView({behavior:'smooth', block:'start'}); }
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      goTo(a.getAttribute('href').slice(1));
    });
  });

  
  const roleCards = document.querySelectorAll('.role-card');
  const roleSelect = document.getElementById('roleSelect');
  
  const GENDER_ROLES = ['كول سنتر / خدمة عملاء', 'مضيف / سيرفس'];
  const residenceSelect = document.getElementById('residenceSelect');
  const residenceOther = document.getElementById('residenceOther');
  const residenceError = document.getElementById('residenceError');
  function toggleResidenceOther(){
    const other = residenceSelect.value === 'محافظة تانية';
    residenceOther.hidden = !other;
    if(!other){ residenceOther.value = ''; }
  }
  residenceSelect.addEventListener('change', toggleResidenceOther);
  residenceOther.addEventListener('input', () => {
    residenceOther.closest('.field').classList.remove('invalid');
  });

  const genderField = document.getElementById('genderField');
  const genderSelect = genderField.querySelector('select[name="gender"]');
  function toggleGender(role){
    const show = GENDER_ROLES.includes(role);
    genderField.hidden = !show;
    genderSelect.disabled = !show;
    if(!show){
      genderSelect.value = '';
      showFieldError('gender', false);
    }
  }

  function setActiveRole(role){
    roleCards.forEach(c => c.classList.toggle('active', c.dataset.role === role));
    if([...roleSelect.options].some(o => o.value === role)){
      roleSelect.value = role;
    }
    toggleGender(roleSelect.value);
  }

  roleCards.forEach(card => {
    card.addEventListener('click', () => {
      setActiveRole(card.dataset.role);
      setTimeout(() => goTo('apply'), 250);
    });
  });

  roleSelect.addEventListener('change', () => {
    setActiveRole(roleSelect.value);
  });

  
  const form = document.getElementById('jobForm');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');

  function showFieldError(name, isInvalid){
    const field = form.querySelector(`[data-field="${name}"]`);
    field.classList.toggle('invalid', isInvalid);
  }

  
  const emailInput = form.querySelector('input[name="email"]');
  const emailError = document.getElementById('emailError');

  const DOMAIN_FIXES = {
    'gmial':'gmail','gmai':'gmail','gamil':'gmail','gnail':'gmail','gmal':'gmail','gmaill':'gmail','gmil':'gmail','gimail':'gmail',
    'yaho':'yahoo','yahooo':'yahoo','yhoo':'yahoo','yahou':'yahoo',
    'hotmial':'hotmail','hotmal':'hotmail','hotnail':'hotmail','homail':'hotmail','hotmaill':'hotmail',
    'outlok':'outlook','outlock':'outlook','outloo':'outlook'
  };
  const PROVIDERS = ['gmail','yahoo','hotmail','outlook','icloud'];
  const BAD_TLDS = ['con','cmo','ocm','vom','xom','cm','co','comm','coom','om','c','cim','coml'];

  
  function findEmailFix(email){
    const at = email.lastIndexOf('@');
    if(at < 1) return null;
    const local = email.slice(0, at);
    const parts = email.slice(at + 1).toLowerCase().split('.');
    if(parts.length !== 2) return null;
    let [name, tld] = parts;
    let changed = false;
    if(DOMAIN_FIXES[name]){ name = DOMAIN_FIXES[name]; changed = true; }
    if(PROVIDERS.includes(name) && BAD_TLDS.includes(tld)){ tld = 'com'; changed = true; }
    if(PROVIDERS.includes(name) && tld !== 'com' && !changed) return null;
    return changed ? `${local}@${name}.${tld}` : null;
  }

  function setEmailError(msg){
    emailError.textContent = msg;
  }

  
  function suggestEmail(email){
    const fix = findEmailFix(email);
    if(!fix) return null;
    emailError.textContent = 'تقصد ';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'email-fix';
    btn.textContent = fix;
    btn.addEventListener('click', () => {
      emailInput.value = fix;
      showFieldError('email', false);
    });
    emailError.appendChild(btn);
    emailError.appendChild(document.createTextNode('؟ اضغط عليه لتصحيح الإيميل.'));
    return true;
  }

  emailInput.addEventListener('input', () => showFieldError('email', false));

  function validate(data){
    let valid = true;
    if(!data.get('name').trim()){ showFieldError('name', true); valid = false; } else showFieldError('name', false);

    const phone = data.get('phone').trim();
    if(!/^01[0-2,5]{1}[0-9]{8}$/.test(phone)){ showFieldError('phone', true); valid = false; } else showFieldError('phone', false);

    const email = data.get('email').trim();
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      setEmailError('البريد الإلكتروني مش صحيح'); showFieldError('email', true); valid = false;
    } else if(email && suggestEmail(email)){
      showFieldError('email', true); valid = false;
    } else showFieldError('email', false);

    const roleValue = data.get('role');
    const resVal = data.get('residence');
    if(!resVal){
      residenceError.textContent = 'من فضلك اختار محل السكن';
      showFieldError('residence', true); valid = false;
    } else if(resVal === 'محافظة تانية' && !residenceOther.value.trim()){
      residenceError.textContent = 'من فضلك اكتب اسم المحافظة';
      showFieldError('residence', true); valid = false;
    } else showFieldError('residence', false);
    if(!roleValue){ showFieldError('role', true); valid = false; } else showFieldError('role', false);
    if(!genderField.hidden && !data.get('gender')){ showFieldError('gender', true); valid = false; } else showFieldError('gender', false);
    if(!data.get('qualification')){ showFieldError('qualification', true); valid = false; } else showFieldError('qualification', false);

    return valid;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    const data = new FormData(form);

    if(!validate(data)){
      formStatus.textContent = 'في بيانات ناقصة أو غلط، راجع الحقول المحددة باللون الأحمر.';
      formStatus.classList.add('show','err');
      return;
    }

    if (!(window.google && google.script && google.script.run)) {
      formStatus.textContent = 'الفورم ده بيبعت الطلبات من خلال Google Apps Script. لو بتفتح الملف محليًا على جهازك، الإرسال مش هيشتغل.';
      formStatus.classList.add('show','err');
      submitBtn.disabled = false;
      submitBtn.textContent = 'إرسال الطلب';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الإرسال...';

    if(data.get('residence') === 'محافظة تانية'){
      data.set('residence', residenceOther.value.trim());
    }
    const payload = {};
    data.forEach((value, key) => { payload[key] = value; });

    google.script.run
      .withSuccessHandler(() => {
        formStatus.innerHTML = '<strong>تم استلام طلبك بنجاح!</strong>شكرًا لاهتمامك بالانضمام لفريق ابن الشام. بياناتك وصلت لفريق التوظيف، وفي حالة توافقها مع الوظيفة المتاحة هيتم التواصل معاك.';
        formStatus.classList.add('show','ok');
        formStatus.scrollIntoView({behavior:'smooth', block:'center'});
        form.reset();
        toggleGender('');
        toggleResidenceOther();
        roleCards.forEach(c => c.classList.remove('active'));
        submitBtn.disabled = false;
        submitBtn.textContent = 'إرسال الطلب';
      })
      .withFailureHandler((err) => {
        console.error(err);
        formStatus.textContent = 'في مشكلة أثناء إرسال الطلب. جرب تاني بعد شوية.';
        formStatus.classList.add('show','err');
        submitBtn.disabled = false;
        submitBtn.textContent = 'إرسال الطلب';
      })
      .submitApplication(payload);
  });
