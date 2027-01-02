(function(){
  var b=document.getElementById('burger'), n=document.getElementById('nav');
  if(b&&n){
    b.addEventListener('click',function(){
      var open=n.classList.toggle('open');
      b.setAttribute('aria-expanded',open?'true':'false');
    });
    n.addEventListener('click',function(e){
      if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}
    });
  }
  var f=document.getElementById('cform');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var name=document.getElementById('fname').value.trim();
      var email=document.getElementById('femail').value.trim();
      var msg=document.getElementById('fmsg').value.trim();
      var text='Hi Safi, I am '+name+' ('+email+'). '+msg;
      window.open('https://wa.me/971562221544?text='+encodeURIComponent(text),'_blank','noopener');
    });
  }
})();
