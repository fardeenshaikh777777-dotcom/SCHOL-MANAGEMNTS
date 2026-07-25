/* ==========================================================================
   Portal shell behaviour — shared by Student / Parent / Teacher / Admin
   ========================================================================== */

function initPortalNav(){
  const buttons = document.querySelectorAll('.portal-nav button[data-pane]');
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      buttons.forEach(b=>b.classList.remove('active'));
      document.querySelectorAll('.portal-pane').forEach(p=>p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.getAttribute('data-pane')).classList.add('active');
      window.scrollTo({top:0, behavior:'smooth'});
      const heading = document.getElementById('portalPaneTitle');
      if(heading) heading.textContent = btn.getAttribute('data-title') || btn.textContent.trim();
    });
  });
}

const CHART_COLORS = { primary:'#0D6EFD', secondary:'#20C997', navy:'#0A1F3D', amber:'#FFB11B', red:'#FF4A4A', grid:'rgba(134,149,171,0.18)' };

function chartFont(){
  return { family:"Inter, sans-serif", size:11 };
}

function makeLineChart(ctx, labels, data, label){
  return new Chart(ctx, {
    type:'line',
    data:{ labels, datasets:[{
      label, data, borderColor:CHART_COLORS.primary, backgroundColor:'rgba(13,110,253,.12)',
      fill:true, tension:.4, pointRadius:3, pointBackgroundColor:CHART_COLORS.primary, borderWidth:2.5
    }]},
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false} },
      scales:{
        x:{ grid:{display:false}, ticks:{font:chartFont()} },
        y:{ grid:{color:CHART_COLORS.grid}, ticks:{font:chartFont()} }
      }
    }
  });
}

function makeBarChart(ctx, labels, data, label, color){
  return new Chart(ctx, {
    type:'bar',
    data:{ labels, datasets:[{ label, data, backgroundColor:color || CHART_COLORS.secondary, borderRadius:8, maxBarThickness:38 }]},
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false} },
      scales:{
        x:{ grid:{display:false}, ticks:{font:chartFont()} },
        y:{ grid:{color:CHART_COLORS.grid}, ticks:{font:chartFont()} }
      }
    }
  });
}

function makeDoughnutChart(ctx, labels, data){
  return new Chart(ctx, {
    type:'doughnut',
    data:{ labels, datasets:[{ data, backgroundColor:[CHART_COLORS.secondary, CHART_COLORS.amber, CHART_COLORS.red], borderWidth:0 }]},
    options:{
      responsive:true, maintainAspectRatio:false, cutout:'68%',
      plugins:{ legend:{ position:'bottom', labels:{ boxWidth:10, boxHeight:10, usePointStyle:true, font:chartFont() } } }
    }
  });
}
