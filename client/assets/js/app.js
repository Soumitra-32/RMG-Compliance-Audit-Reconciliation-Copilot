// app.js — vanilla JS, no fetch, all data from mock-data.js
(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const severityClass=s=>s==="High"?"badge-high":s==="Medium"?"badge-med":"badge-low";

  // Theme
  function initTheme(){
    function apply(t){
      document.documentElement.setAttribute('data-theme', t);
      var icon=$('#themeIcon');
      if(icon){ icon.className = t==='dark' ? 'fa-solid fa-sun theme-icon' : 'fa-solid fa-moon theme-icon'; }
      try{ localStorage.setItem('theme', t); }catch(e){}
    }
    // set initial icon
    var cur=document.documentElement.getAttribute('data-theme')||'light';
    var icon=$('#themeIcon'); if(icon) icon.className = cur==='dark'?'fa-solid fa-sun':'fa-solid fa-moon';
    $$('#themeToggle').forEach(function(btn){
      btn.addEventListener('click', function(){
        var cur=document.documentElement.getAttribute('data-theme');
        var nxt=cur==='dark'?'light':'dark';
        apply(nxt);
      });
    });
    // listen to system changes only if user chose system (or no pref)
    try{
      var saved=localStorage.getItem('theme');
      if(!saved || saved==='system'){
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e){
          if(!localStorage.getItem('theme') || localStorage.getItem('theme')==='system'){
            document.documentElement.setAttribute('data-theme', e.matches?'dark':'light');
            var ic=$('#themeIcon'); if(ic) ic.className=e.matches?'fa-solid fa-sun':'fa-solid fa-moon';
          }
        });
      }
    }catch(e){}
  }

  function setScore(){
    var sc=MOCK.score;
    var val=$('#scoreVal'), band=$('#scoreBand'), dateEl=$('#topDate');
    if(dateEl) dateEl.textContent=new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
    if(val) val.textContent=sc.overall+'%';
    if(band){ band.textContent=sc.band; band.className='badge '+(sc.overall>=75?'badge-success':sc.overall>=60?'badge-med':'badge-high'); }
    var fill=$('#scoreRingFill');
    if(fill){
      var circ=2*Math.PI*42; var off=circ*(1-sc.overall/100);
      fill.style.strokeDasharray=circ; fill.style.strokeDashoffset=circ;
      requestAnimationFrame(function(){ fill.style.strokeDashoffset=off; });
      // color by band
      var col=sc.overall>=75?'var(--accent)':sc.overall>=60?'#D97706':'#9B2C2C';
      fill.setAttribute('stroke', col);
    }
    var breakdown=$('#breakdown');
    if(breakdown){
      breakdown.innerHTML=sc.categories.map(function(c){
        var clr=c.score>=75?'var(--accent)':c.score>=60?'#D97706':'#9B2C2C';
        return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">'
          +'<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;gap:12px"><span style="font-size:13px;font-weight:600">'+c.label+'</span><span class="mono" style="font-size:12px;color:var(--text-secondary)">'+c.score+'%</span></div>'
          +'<div class="track" style="margin-top:6px"><div class="track-fill" style="width:'+c.score+'%;background:'+clr+'"></div></div></div>'
          +'<span class="kpi-label" style="white-space:nowrap">'+c.weight+'% wt</span></div>';
      }).join('');
    }
  }

  function renderExtracted(){
    var tbody=$('#extractedBody'); if(!tbody) return;
    tbody.innerHTML=MOCK.extracted.map(function(r){
      var cls=r.ocr>=92?'badge-success':r.ocr>=88?'badge-med':'badge-high';
      return '<tr><td class="mono" style="font-weight:600">'+r.workerId+'</td><td>'+r.name+'</td><td class="mono">'+r.attendanceHours+' h</td><td class="mono">'+r.payrollOtHours+' h</td><td><span class="badge">'+r.certificate+'</span></td><td class="mono">'+r.validUntil+'</td><td><span class="badge '+cls+'">'+r.ocr+'%</span></td></tr>';
    }).join('');
  }

  function renderFlags(filter){
    filter=filter||'All';
    var tbody=$('#flagsBody'), countEl=$('#flagsCount'); if(!tbody) return;
    var rows= filter==='All'? MOCK.redFlags : MOCK.redFlags.filter(function(r){return r.severity===filter;});
    if(countEl) countEl.textContent=rows.length+' flags'+(filter!=='All'?' — '+filter:'');
    // fade swap
    tbody.style.opacity='0';
    setTimeout(function(){
      tbody.innerHTML=rows.map(function(r,i){
        var areaIcon=r.category==='Working Hours'?'fa-clock':r.category==='Wages'?'fa-money-bill':r.category==='Certificates'?'fa-certificate':'fa-tag';
        var dot=r.status==='Open'?'#D97706':'#0F4C3A';
        return '<tr class="row-enter" style="animation-delay:'+(i*40)+'ms"><td class="mono" style="font-weight:600"><a href="#" data-worker="'+r.workerId+'" style="color:var(--accent);text-decoration:none">'+r.workerId+'</a></td>'
          +'<td><div style="font-weight:600;font-size:13px">'+r.issue+'</div><div style="color:var(--text-secondary);font-size:12px;margin-top:2px">'+r.details+'</div></td>'
          +'<td class="mono" style="font-size:11px;color:var(--text-secondary)">'+r.legal+'</td>'
          +'<td><span class="badge '+severityClass(r.severity)+'">'+r.severity+'</span></td>'
          +'<td><span class="badge"><i class="fa-solid '+areaIcon+'" style="font-size:10px"></i> '+r.category+'</span></td>'
          +'<td><span style="display:inline-flex;align-items:center;gap:6px;font-size:12px"><span style="width:7px;height:7px;border-radius:50%;background:'+dot+';display:inline-block"></span>'+r.status+'</span></td></tr>';
      }).join('');
      tbody.style.opacity='1';
      // bind drawer
      $$('[data-worker]').forEach(function(a){
        a.addEventListener('click', function(e){
          e.preventDefault();
          var id=a.getAttribute('data-worker');
          var flag=MOCK.redFlags.find(function(x){return x.workerId===id;})||MOCK.redFlags[0];
          openDrawer(flag);
        });
      });
    }, 180);
  }

  function renderCerts(){
    var wrap=$('#certGrid'); if(!wrap) return;
    wrap.innerHTML=MOCK.certificates.map(function(c){
      var badge=c.status==='Valid'?'badge-success':c.status==='Expired'?'badge-high':'badge-med';
      return '<div class="card" style="padding:14px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><div style="font-weight:700">'+c.type+'</div><span class="badge '+badge+'">'+c.status+'</span></div><div class="mono" style="font-size:12px;color:var(--text-secondary);margin-top:6px">'+c.number+' · '+c.issuer+'</div><div style="display:flex;justify-content:space-between;margin-top:10px;font-size:12px"><span style="color:var(--text-secondary)">Valid until</span><span class="mono" style="font-weight:600">'+c.validUntil+'</span></div><div class="track" style="margin-top:8px"><div class="track-fill" style="width:'+Math.max(6,Math.min(100,100-(90-c.daysLeft)))+'%;background:var(--accent)"></div></div><div style="font-size:11px;color:var(--text-secondary);margin-top:6px">'+(c.daysLeft>=0?c.daysLeft+' days left':Math.abs(c.daysLeft)+' days overdue')+'</div></div>';
    }).join('');
  }

  function renderRemediation(){
    var sum=$('#remSum'), list=$('#remList');
    if(sum) sum.textContent=MOCK.remediation.summary;
    if(list){
      list.innerHTML=MOCK.remediation.actions.map(function(a){
        return '<div class="vtimeline-item card" style="padding:14px 14px 12px 16px"><div class="vtimeline-dot">'+a.step+'</div>'
          +'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><div style="font-weight:700">'+a.title+'</div><span class="badge '+(a.severity==='High'?'badge-high':'badge-med')+'">'+a.severity+'</span></div>'
          +'<div style="color:var(--text-secondary);font-size:13px;margin-top:6px">'+a.detail+'</div>'
          +'<div style="margin-top:10px;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--border);border-radius:999px;padding:4px 10px;background:var(--bg-secondary);font-size:12px"><span style="width:18px;height:18px;border-radius:50%;background:var(--text-primary);color:var(--surface);display:grid;place-items:center;font-size:10px;font-weight:700">'+a.owner.charAt(0)+'</span> '+a.owner+'</div></div>';
      }).join('');
    }
  }

  function openDrawer(flag){
    var d=$('#drawer'), body=$('#drawerBody');
    if(!d||!body) return;
    body.innerHTML='<div class="kpi-label">'+flag.id+' · '+flag.category+'</div><div style="font-weight:700;margin-top:4px">'+flag.issue+'</div><div style="font-size:13px;color:var(--text-secondary);margin-top:4px">'+flag.details+'</div><div class="mono" style="font-size:12px;color:var(--text-secondary);margin-top:10px">'+flag.legal+'</div><div style="margin-top:10px;display:flex;gap:6px"><span class="badge '+severityClass(flag.severity)+'">'+flag.severity+'</span><span class="badge">'+flag.category+'</span></div><div style="margin-top:12px;font-size:12px"><span style="color:var(--text-secondary)">Worker:</span> <span class="mono" style="font-weight:600">'+flag.workerId+'</span></div><div style="margin-top:8px;padding:10px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:8px;font-size:12px;color:var(--text-secondary)">Suggested action: review row evidence, correct payroll or roster, and re-run reconciliation. Immutable audit log retained.</div>';
    d.style.display='block';
    requestAnimationFrame(function(){ d.style.opacity='1'; });
  }
  function closeDrawer(){ var d=$('#drawer'); if(d) d.style.display='none'; }

  function initUploadSimulation(){
    var btn=$('#simulateUpload'), bar=$('#uploadProgressBar'), topBar=$('#topProgress'), status=$('#uploadStatus'), extractedCard=$('#extractedCard'), uploadBar=$('#uploadBar');
    if(!btn) return;
    btn.addEventListener('click', function(){
      btn.disabled=true; btn.textContent='Processing…';
      if(status) status.textContent='Validating CSV schemas and running OCR…';
      if(bar) bar.style.width='18%'; if(topBar) topBar.style.width='28%';
      if(extractedCard) extractedCard.style.display='none';
      setTimeout(function(){ if(bar) bar.style.width='56%'; if(topBar) topBar.style.width='56%'; if(status) status.textContent='Reconciling attendance vs payroll…'; },700);
      setTimeout(function(){ if(bar) bar.style.width='86%'; if(topBar) topBar.style.width='86%'; if(status) status.textContent='Extracting certificates (Bangla/English)…'; },1300);
      setTimeout(function(){
        if(bar) bar.style.width='100%'; if(topBar) topBar.style.width='100%';
        if(status) status.textContent='Done — 8 workers, 4 certificates. 12 flags generated.';
        if(extractedCard) extractedCard.style.display='block';
        renderExtracted();
        btn.textContent='Re-run reconciliation'; btn.disabled=false;
        var ring=$('#scoreRing'); if(ring){ ring.style.transform='scale(1.03)'; setTimeout(function(){ ring.style.transform='scale(1)'; topBar.style.width='0%'; }, 900); }
      },2000);
    });
    $$('.dropzone').forEach(function(dz){
      dz.addEventListener('dragover', function(e){ e.preventDefault(); dz.classList.add('dragover'); });
      dz.addEventListener('dragleave', function(){ dz.classList.remove('dragover'); });
      dz.addEventListener('drop', function(e){ e.preventDefault(); dz.classList.remove('dragover'); dz.classList.add('ready'); setTimeout(function(){ dz.classList.remove('ready'); },1200); });
      dz.addEventListener('click', function(){ dz.classList.add('ready'); });
    });
    var dc=$('#drawerClose'), db=$('#drawerBackdrop');
    if(dc) dc.addEventListener('click', closeDrawer);
    if(db) db.addEventListener('click', closeDrawer);
  }

  function initRouting(){
    var links=$$('[data-view]'), views=$$('[data-view-panel]');
    var current='dashboard';
    function show(view, animate){
      if(animate && view!==current){
        var outgoing=views.find(function(v){return v.dataset.viewPanel===current;});
        var incoming=views.find(function(v){return v.dataset.viewPanel===view;});
        if(outgoing){ outgoing.style.opacity='0'; outgoing.style.transform='translateY(-8px)'; }
        setTimeout(function(){
          views.forEach(function(v){ v.style.display=(v.dataset.viewPanel===view?'block':'none'); v.style.opacity='0'; v.style.transform='translateY(8px)'; });
          requestAnimationFrame(function(){
            if(incoming){ incoming.style.opacity='1'; incoming.style.transform='translateY(0)'; }
          });
        }, 200);
      } else {
        views.forEach(function(v){ v.style.display=(v.dataset.viewPanel===view?'block':'none'); v.style.opacity='1'; v.style.transform='none'; });
      }
      links.forEach(function(a){
        var active=a.dataset.view===view;
        a.classList.toggle('active', active);
      });
      current=view;
      var hash=view==='dashboard'?'':view;
      if(history.replaceState) history.replaceState(null,'','#'+hash);
      // show upload bar only on uploads
      var ub=$('#uploadBar'); if(ub) ub.style.display=(view==='uploads'?'flex':'none');
      // trigger ring anim when entering dashboard
      if(view==='dashboard') setTimeout(setScore, 80);
    }
    links.forEach(function(a){
      a.addEventListener('click', function(e){ e.preventDefault(); show(a.dataset.view, true); });
    });
    var h=(location.hash||'').replace('#','');
    var valid=['dashboard','uploads','reconciliation','remediation'];
    show(valid.includes(h)?h:'dashboard', false);
    // ensure bar visibility on init
    var ub=$('#uploadBar'); if(ub) ub.style.display=((h==='uploads')?'flex':'none');
    if(!h || h==='dashboard') { if(ub) ub.style.display='none'; }
  }

  function initFilters(){
    $$('[data-filter]').forEach(function(b){
      b.addEventListener('click', function(){
        $$('[data-filter]').forEach(function(x){ x.classList.remove('active'); });
        b.classList.add('active');
        renderFlags(b.dataset.filter);
      });
    });
  }
  function initPrint(){ $$('[data-print]').forEach(function(b){ b.addEventListener('click', function(){ window.print(); }); }); }

  document.addEventListener('DOMContentLoaded', function(){
    initTheme();
    setScore();
    renderFlags('All');
    renderCerts();
    renderRemediation();
    initUploadSimulation();
    initRouting();
    initFilters();
    initPrint();
  });
})();
