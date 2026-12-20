const filters=document.querySelector('.filters');
if(filters){
  const input=filters.querySelector('input');
  const category=filters.querySelector('select');
  const posts=[...document.querySelectorAll('.story')];
  const empty=document.querySelector('.empty');
  function filter(){
    const term=input.value.trim().toLowerCase();
    for (const post of posts) {
      const matchesCategory=!category.value || post.dataset.category===category.value;
      post.hidden=!(matchesCategory && post.textContent.toLowerCase().includes(term));
    }
    empty.hidden=posts.some(post=>!post.hidden);
  }
  filters.hidden=false;
  input.addEventListener('input',filter);
  category.addEventListener('change',filter);
  empty.querySelector('button').onclick=()=>{
    input.value='';
    category.value='';
    filter();
    input.focus();
  };
  window.addEventListener('pageshow',filter);
  filter();
}
