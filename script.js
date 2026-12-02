/* ============ DATA ============ */
const DOCTORS = [
  {id:'d1',name:'Dr. Ahmed Raza',spec:'Cardiologist',img:'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',slots:['09:00','11:00','15:00','17:00']},
  {id:'d2',name:'Dr. Fatima Khan',spec:'Dermatologist',img:'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',slots:['10:00','12:00','16:00']},
  {id:'d3',name:'Dr. Bilal Hussain',spec:'General Physician',img:'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',slots:['09:00','10:00','14:00','18:00']},
  {id:'d4',name:'Dr. Ayesha Siddiqui',spec:'Pediatrician',img:'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',slots:['08:00','11:00','13:00']},
  {id:'d5',name:'Dr. Usman Tariq',spec:'Orthopedic',img:'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',slots:['10:00','12:00','17:00']},
  {id:'d6',name:'Dr. Sana Malik',spec:'Gynecologist',img:'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',slots:['09:00','13:00','16:00']}
];

const specialtyImages = {
  'Cardiologist':'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80',
  'Dermatologist':'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
  'General Physician':'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80',
  'Pediatrician':'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=800&q=80',
  'Orthopedic':'https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=800&q=80',
  'Gynecologist':'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80'
};

const SERVICES = [
  {key:'hospital',icon:'fa-hospital',title:'Hospital & Clinic Info',short:'Find verified hospitals near you using GPS.',desc:'Smart navigation to hospitals in Multan & Punjab with verified ratings.',features:['Real-time GPS location','Verified hospital profiles','Google Maps integration','Patient ratings & reviews'],cta:'Find Hospitals on Map',act:'findNearbyHospitals()'},
  {key:'appointment',icon:'fa-user-doctor',title:'Smart Appointment',short:'Book real Pakistani doctors, no queues.',desc:'Select a verified doctor, pick a slot, and the booking is sent to the doctor portal for response.',features:['Choose from 6 verified doctors','Pick available time slots','Doctor accepts/rejects booking','Status shown in your account'],cta:'Book Appointment',act:'goTo("appointment")'},
  {key:'reminder',icon:'fa-pills',title:'Working Medicine Alarm',short:'Real ringing alarm at your set time.',desc:'Our alarm uses the Web Audio API so it genuinely rings with a loud beep at your chosen time.',features:['Loud ringing beep sound','Full-screen red alarm popup','Snooze & dismiss','Stored per user account'],cta:'Set Reminder',act:'goTo("reminders")'},
  {key:'emergency',icon:'fa-truck-medical',title:'Emergency One-Tap',short:'Instant dial to Rescue 1122 etc.',desc:"One-tap calling to Pakistan's trusted ambulance services with copy & dial.",features:['Rescue 1122, Edhi, Chhipa','Direct tel: dialing','Copy number option','24/7 services listed'],cta:'View Emergency',act:'goTo("emergency")'}
];

const EMERGENCIES = [
  {name:'Rescue 1122',num:'1122',desc:'Punjab official emergency 24/7'},
  {name:'Edhi Foundation',num:'115',desc:'Nationwide ambulance service'},
  {name:'Chhipa Welfare',num:'1020',desc:'Free ambulance & welfare'},
  {name:'Aman Foundation',num:'1112626888',desc:'Free emergency medical aid'}
];

const OWNER_EMAIL = 'rafianaawaz@gmail.com';

/* ============ STORAGE ============ */
const store = {
  get:(k,d)=>JSON.parse(localStorage.getItem(k))||d,
  set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))
};
let currentUser = store.get('mc_current', null);
const today = new Date().toISOString().split('T')[0];

/* ============ DARK MODE ============ */
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  store.set('mc_theme', theme);
  document.getElementById('themeToggle').innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
document.getElementById('themeToggle').onclick = () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
};
setTheme(store.get('mc_theme', 'light'));

/* ============ AUTH ============ */
function renderAuth(){
  if(currentUser){
    document.getElementById('authScreen').style.display='none';
    document.getElementById('userName').textContent=currentUser.name;
  } else {
    document.getElementById('authScreen').style.display='flex';
  }
}

document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  document.getElementById('loginForm').style.display=t.dataset.tab==='login'?'block':'none';
  document.getElementById('registerForm').style.display=t.dataset.tab==='register'?'block':'none';
});

document.getElementById('registerForm').addEventListener('submit',e=>{
  e.preventDefault();
  const users=store.get('mc_users',[]);
  const username = regUser.value.trim();
  if(users.find(x=>x.user===username)){toast('Username already taken!','error');return;}
  const u={name:regName.value.trim(),user:username,email:regEmail.value.trim(),pass:btoa(regPass.value)};
  users.push(u);store.set('mc_users',users);currentUser=u;store.set('mc_current',u);
  toast('Account created! Welcome '+u.name,'success');renderAuth();refreshAll();e.target.reset();
});

document.getElementById('loginForm').addEventListener('submit',e=>{
  e.preventDefault();
  const users=store.get('mc_users',[]);
  const u=users.find(x=>x.user===loginUser.value.trim()&&x.pass===btoa(loginPass.value));
  if(!u){toast('Wrong Username or Password!','error');return;}
  currentUser=u;store.set('mc_current',u);toast('Welcome back, '+u.name+'!','success');renderAuth();refreshAll();e.target.reset();
});

document.getElementById('logoutBtn').onclick=()=>{currentUser=null;localStorage.removeItem('mc_current');renderAuth();toast('Logged out.','success');};

/* ============ AUDIO ALARM ============ */
let audioCtx=null;
function unlockAudio(){
  if(!audioCtx){audioCtx=new(window.AudioContext||window.webkitAudioContext)();}
  if(audioCtx.state==='suspended')audioCtx.resume();
}
document.addEventListener('click',unlockAudio);

function beep(freq,dur,when=0){
  if(!audioCtx)return;
  const o=audioCtx.createOscillator(),g=audioCtx.createGain();
  o.type='square';o.frequency.value=freq;o.connect(g);g.connect(audioCtx.destination);
  const t=audioCtx.currentTime+when;
  g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.start(t);o.stop(t+dur);
}

function playRing(){
  if(!audioCtx)return;
  let n=0;
  const iv=setInterval(()=>{beep(880,.15);beep(660,.15,.2);if(++n>=8)clearInterval(iv);},500);
}

function showAlarmOverlay(med){
  const ov=document.createElement('div');ov.className='alarm-overlay';
  ov.innerHTML=`<h1>⏰ MEDICINE ALARM</h1><p>Time to take: <strong>${med}</strong></p><button class="btn" id="dismissAlarm">Dismiss</button>`;
  document.body.appendChild(ov);playRing();
  ov.querySelector('#dismissAlarm').onclick=()=>{ov.remove();};
}

/* ============ RENDER SERVICES ============ */
function renderServices(){
  document.getElementById('servicesGrid').innerHTML=SERVICES.map(s=>`
    <div class="service-card" onclick="openServiceModal('${s.key}')">
      <div class="card-content">
        <i class="fa-solid ${s.icon} icon"></i>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
        <span class="card-action"><i class="fa-solid fa-magnifying-glass"></i> Explore Now</span>
      </div>
    </div>`).join('');
}

/* ============ RENDER DOCTORS WITH SEARCH ============ */
function renderDoctors(filter = '', specialty = '') {
  const filtered = DOCTORS.filter(d => {
    const q = filter.toLowerCase();
    const matchName = d.name.toLowerCase().includes(q);
    const matchSpec = d.spec.toLowerCase().includes(q);
    const matchSpecialty = specialty === '' || d.spec === specialty;
    return (matchName || matchSpec) && matchSpecialty;
  });

  document.getElementById('doctorsGrid').innerHTML = filtered.length ? filtered.map(d=>`
    <div class="doctor-card" onclick="selectDoctor('${d.id}')">
      <img src="${d.img}" alt="${d.name}">
      <div class="card-content">
        <h3>${d.name}</h3>
        <p class="spec">${d.spec}</p>
        <p class="slots">${d.slots.length} slots available</p>
        <span class="card-action"><i class="fa-solid fa-calendar-plus"></i> Book Slot</span>
      </div>
    </div>`).join('') : '<p style="text-align:center;color:var(--gray);grid-column:1/-1;padding:40px;"><i class="fa-solid fa-user-slash" style="font-size:3rem;margin-bottom:15px;display:block;"></i>No doctors found matching your search.</p>';

  const sel=document.getElementById('appDoctor');
  sel.innerHTML='<option value="">Select Doctor</option>'+DOCTORS.map(d=>`<option value="${d.id}">${d.name} (${d.spec})</option>`).join('');
}

document.getElementById('doctorSearch').addEventListener('input', function() {
  renderDoctors(this.value, document.getElementById('specialtyFilter').value);
});
document.getElementById('specialtyFilter').addEventListener('change', function() {
  renderDoctors(document.getElementById('doctorSearch').value, this.value);
});

/* ============ RENDER EMERGENCY ============ */
function renderEmergency(){
  document.getElementById('emergencyGrid').innerHTML=EMERGENCIES.map(e=>`
    <div class="emergency-card" onclick="handleEmergencyCall('${e.num}','${e.name}')">
      <div class="em-icon"><i class="fa-solid fa-truck-medical"></i></div>
      <h3>${e.name}</h3>
      <p class="em-number">${e.num}</p>
      <p>${e.desc}</p>
      <span class="card-action"><i class="fa-solid fa-phone"></i> Call Now</span>
    </div>`).join('');
}

function selectDoctor(id){
  document.getElementById('appDoctor').value=id;
  updateDoctorDetails(id);
  goTo('appointment');
  toast('Doctor selected. Pick date & slot.','success');
}

function goTo(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}

/* ============ DYNAMIC DOCTOR DETAILS ============ */
function updateDoctorDetails(doctorId) {
  const d = DOCTORS.find(x => x.id === doctorId);
  const timeSelect = document.getElementById('appTime');
  const docImage = document.querySelector('.form-image img');

  if (d && d.slots) {
    timeSelect.innerHTML = '<option value="">Pick slot</option>' + d.slots.map(s => `<option value="${s}">${s}</option>`).join('');
  } else {
    timeSelect.innerHTML = '<option value="">Select doctor first</option>';
  }

  if (d && docImage && specialtyImages[d.spec]) {
    docImage.src = specialtyImages[d.spec];
    docImage.alt = d.spec + ' Doctor';
  }
}

document.getElementById('appDoctor').addEventListener('change', function() {
  updateDoctorDetails(this.value);
});

/* ============ APPOINTMENT BOOKING ============ */
const appDate=document.getElementById('appDate');
if(appDate) appDate.setAttribute('min', today);

document.getElementById('appointmentForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!currentUser){toast('Please login first!','error');return;}
  const date=appDate.value;
  if(date<today){document.getElementById('dateError').style.display='block';toast('Past date not allowed!','error');return;}
  const d=DOCTORS.find(x=>x.id===appDoctor.value);
  const ap={
    id:Date.now(),
    user:currentUser.user,
    name:appName.value,
    phone:appPhone.value,
    doctor:d.name,
    doctorId:d.id,
    date:appDate.value,
    time:appTime.value,
    status:'pending',
    notified:false
  };
  const all=store.get('mc_appointments',[]);
  all.push(ap);store.set('mc_appointments',all);
  e.target.reset();
  toast('Booking sent to '+d.name+'! Waiting for response.','success');
  renderAppointments();
  updateDashboard();
});

function renderAppointments(){
  if(!currentUser) {
    document.getElementById('appointmentList').innerHTML = '<p style="text-align:center;color:var(--gray);">Please login to view your appointments.</p>';
    return;
  }
  const all = store.get('mc_appointments', []);
  const userAppointments = all.filter(a => a.user === currentUser.user);
  const el=document.getElementById('appointmentList');
  if(!userAppointments.length){el.innerHTML='<p style="text-align:center;color:var(--gray);padding:20px;"><i class="fa-solid fa-calendar-xmark" style="font-size:2rem;margin-bottom:10px;display:block;"></i>No appointments yet. Book your first appointment above!</p>';return;}
  el.innerHTML=`<div style="background:rgba(0,123,255,.1);padding:15px;border-radius:10px;margin-bottom:20px;border-left:4px solid var(--primary);"><i class="fa-solid fa-shield-halved" style="color:var(--primary);margin-right:8px;"></i><strong>Private Data:</strong> Showing appointments for <strong>${currentUser.name}</strong> (Username: ${currentUser.user})</div><h3 style="margin-bottom:15px;"><i class="fa-solid fa-list-check"></i> My Appointments (${userAppointments.length})</h3>`+userAppointments.map(a=>`
    <div class="data-item">
      <div><strong>${a.name}</strong><br><small>${a.doctor} | ${a.date} ${a.time}</small><br><small style="color:var(--gray);">📞 ${a.phone}</small></div>
      <span class="status ${a.status}">${a.status}</span>
      <button class="delete-btn" onclick="cancelAp(${a.id})"><i class="fa-solid fa-trash"></i></button>
    </div>`).join('');
}

window.cancelAp=id=>{
  let all=store.get('mc_appointments',[]).filter(a=>a.id!==id);
  store.set('mc_appointments',all);renderAppointments();updateDashboard();toast('Cancelled.','error');
};

/* ============ DASHBOARD STATS ============ */
function updateDashboard() {
  if (!currentUser) return;
  const all = store.get('mc_appointments', []);
  const userApps = all.filter(a => a.user === currentUser.user);
  const userReminders = store.get('mc_reminders', []).filter(r => r.user === currentUser.user);
  document.getElementById('totalAppointments').textContent = userApps.length;
  document.getElementById('totalReminders').textContent = userReminders.length;
  document.getElementById('acceptedApps').textContent = userApps.filter(a => a.status === 'accepted').length;
  document.getElementById('pendingApps').textContent = userApps.filter(a => a.status === 'pending').length;
}

/* ============ DOCTOR PORTAL (SEPARATED) ============ */
document.getElementById('doctorLoginLink').onclick = e => {
  e.preventDefault();
  const select = document.getElementById('doctorSelect');
  select.innerHTML = '<option value="">-- Select Your Profile --</option>' + 
    DOCTORS.map(d => `<option value="${d.id}">${d.name} (${d.spec})</option>`).join('');
  document.getElementById('doctorPass').value = '';
  document.getElementById('doctorLoginModal').style.display = 'block';
};

window.verifyDoctorLogin = () => {
  const docId = document.getElementById('doctorSelect').value;
  const pass = document.getElementById('doctorPass').value;
  if(!docId) { toast('Please select your doctor profile first!', 'error'); return; }
  if(pass !== 'doc123') { toast('Wrong password! Use: doc123', 'error'); return; }
  document.getElementById('doctorLoginModal').style.display = 'none';
  openDoctorPortal(docId);
};

function openDoctorPortal(doctorId) {
  const all = store.get('mc_appointments', []);
  const doctorAppointments = all.filter(a => a.doctorId === doctorId);
  const docName = DOCTORS.find(d => d.id === doctorId)?.name || 'Doctor';
  const el = document.getElementById('doctorRequests');
  el.innerHTML = `<div style="background:rgba(245,158,11,.1);padding:15px;border-radius:10px;margin-bottom:20px;border-left:4px solid #f59e0b;"><i class="fa-solid fa-user-doctor" style="color:#f59e0b;margin-right:8px;"></i><strong>Role-Based Access:</strong> <strong>${docName}</strong> can only see their own appointments.</div><p style="margin-bottom:20px; padding:15px; background:rgba(0,123,255,.1); border-radius:10px;"><i class="fa-solid fa-user-doctor"></i> Welcome, <strong>${docName}</strong>! You have <strong>${doctorAppointments.length}</strong> appointment request(s).</p>` + 
  (doctorAppointments.length ? doctorAppointments.map(a => `
    <div class="req-card">
      <div><strong>${a.name}</strong> <span style="color:var(--gray); font-size:0.85rem;">(Patient)</span><br><small>📞 ${a.phone} | 📅 ${a.date} at ${a.time}</small><br><span class="status ${a.status}" style="margin-top:5px; display:inline-block;">${a.status}</span></div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-secondary" style="padding:8px 16px; font-size:0.9rem;" onclick="respond(${a.id},'accepted')"><i class="fa-solid fa-check"></i> Accept</button> 
        <button class="btn btn-danger" style="padding:8px 16px; font-size:0.9rem;" onclick="respond(${a.id},'rejected')"><i class="fa-solid fa-xmark"></i> Reject</button>
      </div>
    </div>`).join('') : '<p style="text-align:center; color:var(--gray); padding:20px;"><i class="fa-solid fa-calendar-check"></i><br>No appointment requests for you yet.</p>');
  document.getElementById('doctorPortal').style.display = 'block';
}

window.respond = (id, status) => {
  let all = store.get('mc_appointments', []);
  const ap = all.find(a => a.id === id);
  if(ap) {
    ap.status = status;
    store.set('mc_appointments', all);
    openDoctorPortal(ap.doctorId);
    renderAppointments();
    updateDashboard();
    toast(`Appointment ${status} successfully!`, 'success');
  }
};

/* ============ REMINDERS ============ */
document.getElementById('reminderForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!currentUser){toast('Login first.','error');return;}
  const r={id:Date.now(),user:currentUser.user,medicine:medName.value,time:medTime.value,freq:medFreq.value,lastNotified:''};
  const all=store.get('mc_reminders',[]);all.push(r);store.set('mc_reminders',all);
  e.target.reset();toast('Alarm set! It WILL ring at '+r.time,'success');renderReminders();updateDashboard();
});

function renderReminders(){
  if(!currentUser) { document.getElementById('reminderList').innerHTML = '<p style="text-align:center;color:var(--gray);">Please login to view your reminders.</p>'; return; }
  const all=store.get('mc_reminders',[]).filter(r=>r.user===currentUser.user);
  const el=document.getElementById('reminderList');
  if(!all.length){el.innerHTML='<p style="text-align:center;color:var(--gray);">No reminders.</p>';return;}
  el.innerHTML='<h3 style="margin-bottom:15px;"><i class="fa-solid fa-bell"></i> My Alarms (Private)</h3>'+all.map(r=>`
    <div class="data-item">
      <div><strong>${r.medicine}</strong><br><small><i class="fa-solid fa-clock"></i> ${r.time} | ${r.freq}</small></div>
      <button class="delete-btn" onclick="delRem(${r.id})"><i class="fa-solid fa-trash"></i></button>
    </div>`).join('');
}

window.delRem=id=>{
  let all=store.get('mc_reminders',[]).filter(r=>r.id!==id);
  store.set('mc_reminders',all);renderReminders();updateDashboard();
};

setInterval(()=>{
  if(!audioCtx||!currentUser)return;
  const now=new Date();
  const cur=now.toTimeString().substring(0,5);
  const td=now.toISOString().split('T')[0];
  let all=store.get('mc_reminders',[]);
  let ch=false;
  all.forEach(r=>{
    if(r.user===currentUser.user&&r.time===cur&&r.lastNotified!==td){
      showAlarmOverlay(r.medicine);
      r.lastNotified=td;ch=true;
    }
  });
  if(ch)store.set('mc_reminders',all);
},1000);

/* ============ APPOINTMENT REMINDER ============ */
function checkAppointmentReminders() {
  if (!currentUser) return;
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  const appointments = store.get('mc_appointments', []);
  let changed = false;
  appointments.forEach(appt => {
    if (appt.user === currentUser.user && appt.status === 'accepted' && appt.date === todayStr && !appt.notified) {
      const [hours, minutes] = appt.time.split(':').map(Number);
      const diff = (hours * 60 + minutes) - (now.getHours() * 60 + now.getMinutes());
      if (diff <= 60 && diff > 0) {
        showAppointmentNotification(appt);
        appt.notified = true;
        changed = true;
      }
    }
  });
  if (changed) store.set('mc_appointments', appointments);
}

function showAppointmentNotification(appt) {
  const n = document.createElement('div');
  n.style.cssText = 'position:fixed;top:20px;right:20px;background:linear-gradient(135deg,#007bff,#0056b3);color:white;padding:20px;border-radius:15px;box-shadow:0 10px 30px rgba(0,0,0,.3);z-index:100000;animation:slideIn .5s ease;max-width:350px;';
  n.innerHTML = `<div style="display:flex;align-items:center;gap:15px;margin-bottom:10px;"><i class="fa-solid fa-bell" style="font-size:2rem;"></i><h3 style="margin:0;">Appointment Reminder!</h3></div><p style="margin:10px 0;">You have an appointment with <strong>${appt.doctor}</strong></p><p style="margin:5px 0;">📅 ${appt.date}</p><p style="margin:5px 0;">⏰ ${appt.time}</p><button onclick="this.parentElement.remove()" style="margin-top:15px;background:white;color:#007bff;border:none;padding:8px 20px;border-radius:20px;cursor:pointer;font-weight:600;">OK, Got it!</button>`;
  document.body.appendChild(n);
  if (audioCtx) { beep(880, 0.2); setTimeout(() => beep(660, 0.2), 300); }
  setTimeout(() => { if (n.parentElement) n.remove(); }, 15000);
}
setInterval(checkAppointmentReminders, 60000);

/* ============ EXPLORE MODAL ============ */
window.openServiceModal=key=>{
  const s=SERVICES.find(x=>x.key===key);
  document.getElementById('modalDynamicContent').innerHTML=`
    <i class="fa-solid ${s.icon} service-detail-icon"></i>
    <h2 class="service-detail-title">${s.title}</h2>
    <p class="service-detail-desc">${s.desc}</p>
    <ul class="feature-list">${s.features.map(f=>`<li><i class="fa-solid fa-check-circle"></i> ${f}</li>`).join('')}</ul>
    <button class="btn btn-primary" onclick="${s.act}; closeServiceModal();"><i class="fa-solid fa-arrow-right"></i> ${s.cta}</button>`;
  document.getElementById('serviceModal').style.display='block';
};
window.closeServiceModal=()=>document.getElementById('serviceModal').style.display='none';

/* ============ EMERGENCY ============ */
window.handleEmergencyCall=(n,name)=>{
  document.getElementById('modalServiceName').textContent='Calling '+name;
  document.getElementById('modalNumber').textContent=n;
  document.getElementById('dialBtn').href='tel:'+n;
  document.getElementById('emergencyModal').style.display='block';
};
window.copyNumber=()=>{
  navigator.clipboard.writeText(document.getElementById('modalNumber').textContent);
  toast('Number copied!','success');
};

/* ============ HOSPITAL MAP ============ */
window.findNearbyHospitals=()=>{
  if(navigator.geolocation){
    toast('Locating...','success');
    navigator.geolocation.getCurrentPosition(
      p=>window.open(`https://www.google.com/maps/search/hospitals+near+me/@${p.coords.latitude},${p.coords.longitude},14z`,'_blank'),
      ()=>window.open('https://www.google.com/maps/search/hospitals+near+Multan+Punjab+Pakistan','_blank')
    );
  }
};

/* ============ CONTACT + MESSAGE LOG ============ */
function renderContactMessages() {
  const msgs = store.get('mc_contacts', []);
  const el = document.getElementById('contactMessageList');
  if(!msgs.length) { el.innerHTML = '<p style="text-align:center; color:var(--gray); padding:10px;"><i class="fa-solid fa-inbox"></i> No messages sent yet.</p>'; return; }
  el.innerHTML = '<h3 style="margin-bottom:20px; color:var(--text); border-bottom: 2px solid var(--border); padding-bottom: 10px;"><i class="fa-solid fa-clock-rotate-left"></i> Sent Messages Log (History)</h3>' + 
  msgs.map(m => `
    <div class="data-item" style="flex-direction: column; align-items: flex-start; gap: 10px; border-left: 4px solid var(--primary); background: var(--bg); padding: 15px; border-radius: 8px; margin-bottom: 15px;">
      <div style="width:100%; display:flex; justify-content:space-between; align-items:center;">
        <strong style="color:var(--primary); font-size: 1.1rem;"><i class="fa-solid fa-user"></i> ${m.name}</strong>
        <small style="color:var(--gray); background: var(--card-bg); padding: 4px 10px; border-radius: 12px;">${m.date}</small>
      </div>
      <p style="margin: 0; color: var(--text); font-size: 0.9rem;"><i class="fa-solid fa-envelope"></i> ${m.email}</p>
      <p style="margin: 10px 0 0 0; color: var(--text); background: var(--card-bg); padding: 12px; border-radius: 8px; width: 100%; border: 1px solid var(--border); font-style: italic;">"${m.message}"</p>
      <button class="delete-btn" onclick="deleteContactMsg(${m.id})" style="align-self: flex-end; margin-top:5px; font-size: 0.8rem;"><i class="fa-solid fa-trash"></i> Clear Log</button>
    </div>`).join('');
}

window.deleteContactMsg = (id) => {
  let msgs = store.get('mc_contacts', []).filter(m => m.id !== id);
  store.set('mc_contacts', msgs);
  renderContactMessages();
  toast('Message log cleared.', 'error');
};

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const message = document.getElementById('contactMessage').value;
  const msgLog = { id: Date.now(), name, email, message, date: new Date().toLocaleString() };
  let msgs = store.get('mc_contacts', []);
  msgs.push(msgLog);
  store.set('mc_contacts', msgs);
  renderContactMessages();
  const subject = encodeURIComponent(`MediConnect Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
  toast('✅ Message saved in log & email app opened!','success');
  this.reset();
});

/* ============ NEWSLETTER ============ */
document.getElementById('newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();
  const em=newsEmail.value;
  let s=store.get('mc_news',[]);
  if(s.includes(em)){toast('Already subscribed','error');}
  else{s.push(em);store.set('mc_news',s);toast('Subscribed!','success');}
  e.target.reset();
});

/* ============ PARALLAX ============ */
window.addEventListener('scroll',()=>{
  const bg = document.getElementById('heroBg');
  if(bg) bg.style.transform='translateY('+(window.scrollY*0.4)+'px)';
});

/* ============ NAV / MODAL / TOAST ============ */
document.querySelector('.hamburger').onclick=()=>document.querySelector('.nav-links').classList.toggle('active');
document.querySelectorAll('.close-modal').forEach(x=>x.onclick=()=>x.closest('.modal').style.display='none');
window.onclick=e=>{if(e.target.classList.contains('modal'))e.target.style.display='none';};

function toast(m,t='success'){
  const c=document.getElementById('toast-container');
  const d=document.createElement('div');
  d.className='toast '+t;
  d.innerHTML=`<i class="fa-solid fa-circle-${t==='success'?'check':'xmark'}"></i><span>${m}</span>`;
  c.appendChild(d);
  setTimeout(()=>{d.style.opacity='0';setTimeout(()=>d.remove(),400);},4000);
}

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',function(e){
  const t=document.querySelector(this.getAttribute('href'));
  if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});document.querySelector('.nav-links').classList.remove('active');}
}));

function refreshAll(){
  renderAppointments();
  renderReminders();
  renderContactMessages();
  updateDashboard();
}

// Initialize
renderServices();
renderDoctors();
renderEmergency();
renderAuth();
refreshAll();