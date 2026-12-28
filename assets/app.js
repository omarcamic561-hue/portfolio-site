document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
  document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));
  c.classList.add('active');
  const f=c.dataset.filter;
  document.querySelectorAll('.card').forEach(card=>{
    card.style.display=(f==='all'||card.dataset.cat===f)?'':'none';
  });
}));
// 视频墙：移动端点按展开复盘抽屉（不依赖 hover）
document.querySelectorAll('.vcard').forEach(v=>v.addEventListener('click',()=>v.classList.toggle('open')));
