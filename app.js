const STORAGE_KEY = "campusfind-listings-v1";
const seedListings = [
  {id:101,type:"Found",category:"Accessories",name:"Blue water bottle",location:"Sports ground",date:"2026-12-08",description:"Blue stainless-steel bottle with a small mountain sticker. Handed in near the entrance.",reporter:"Aarav",email:"aarav@example.com",status:"Active"},
  {id:102,type:"Lost",category:"Electronics",name:"Black wireless earbuds",location:"Main library, second floor",date:"2026-12-07",description:"Small black case. The case has a scratch on the right side.",reporter:"Diya",email:"diya@example.com",status:"Active"},
  {id:103,type:"Found",category:"Books & Notes",name:"Data structures notebook",location:"CSE block, room 204",date:"2026-12-06",description:"A ruled notebook with handwritten DSA notes. Name is not visible on the cover.",reporter:"Rohan",email:"rohan@example.com",status:"Active"},
  {id:104,type:"Lost",category:"Accessories",name:"Silver keychain with 3 keys",location:"Cafeteria",date:"2026-12-05",description:"Three silver keys attached to a round green keychain.",reporter:"Meera",email:"meera@example.com",status:"Active"},
  {id:105,type:"Found",category:"Clothing",name:"Navy blue hoodie",location:"Auditorium",date:"2026-12-04",description:"Medium-size navy hoodie found on the last row after an event.",reporter:"Kabir",email:"kabir@example.com",status:"Resolved"}
];
let listings = loadListings();
const $ = id => document.getElementById(id);
const icons = {Electronics:"🎧",Accessories:"🔑","Books & Notes":"📚",Clothing:"🧥",Other:"📦"};
function loadListings(){
  try { const saved=localStorage.getItem(STORAGE_KEY); return saved?JSON.parse(saved):seedListings; }
  catch { return seedListings; }
}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(listings));}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function formatDate(value){if(!value)return "";return new Date(value+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});}
function render(){
  $("totalCount").textContent=listings.length;
  $("lostCount").textContent=listings.filter(x=>x.type==="Lost"&&x.status==="Active").length;
  $("foundCount").textContent=listings.filter(x=>x.type==="Found"&&x.status==="Active").length;
  $("resolvedCount").textContent=listings.filter(x=>x.status==="Resolved").length;
  renderListings();
}
function renderListings(){
  const q=$("searchInput").value.trim().toLowerCase(), type=$("typeFilter").value, category=$("categoryFilter").value,status=$("statusFilter").value;
  const results=listings.filter(x=>{
    const text=[x.name,x.location,x.description,x.category].join(" ").toLowerCase();
    return (!q||text.includes(q))&&(type==="all"||x.type===type)&&(category==="all"||x.category===category)&&(status==="all"||x.status===status);
  }).sort((a,b)=>b.id-a.id);
  $("resultsLabel").textContent=`Showing ${results.length} of ${listings.length} listing${listings.length===1?"":"s"}`;
  $("emptyState").classList.toggle("hidden",results.length>0);
  $("listingGrid").innerHTML=results.map(x=>`
    <article class="listing-card">
      <div class="card-top"><span class="type-tag ${x.type.toLowerCase()}">${x.type.toUpperCase()}</span><span class="status-tag">${x.status}</span></div>
      <div class="item-symbol">${icons[x.category]||"📦"}</div>
      <h3>${escapeHTML(x.name)}</h3>
      <p class="item-description">${escapeHTML(x.description)}</p>
      <div class="item-meta"><span>⌖ ${escapeHTML(x.location)}</span><span>◷ ${formatDate(x.date)}</span></div>
      <div class="card-actions">
        <button class="small-button" data-action="contact" data-id="${x.id}">Contact reporter</button>
        <button class="small-button resolve" data-action="resolve" data-id="${x.id}" ${x.status==="Resolved"?"disabled":""}>${x.status==="Resolved"?"Resolved":"Mark resolved"}</button>
      </div>
    </article>`).join("");
}
function openDialog(){
  $("listingForm").reset();$("listingId").value="";$("itemDate").value=new Date().toISOString().slice(0,10);
  $("dialogTitle").textContent="Report an item";$("formError").textContent="";$("listingDialog").showModal();
}
function toast(message){
  $("toast").textContent=message;$("toast").classList.add("show");
  clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2600);
}
["reportTopBtn","reportHeroBtn","reportBrowseBtn"].forEach(id=>$(id).addEventListener("click",openDialog));
$("closeDialog").addEventListener("click",()=>$("listingDialog").close());
$("cancelDialog").addEventListener("click",()=>$("listingDialog").close());
["searchInput","typeFilter","categoryFilter","statusFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderListings));
$("clearFilters").addEventListener("click",()=>{
  $("searchInput").value="";$("typeFilter").value="all";$("categoryFilter").value="all";$("statusFilter").value="active";renderListings();
});
$("listingForm").addEventListener("submit",event=>{
  event.preventDefault();
  const email=$("reporterEmail").value.trim();
  const listing={
    id:Date.now(),type:$("itemType").value,category:$("itemCategory").value,
    name:$("itemName").value.trim(),location:$("itemLocation").value.trim(),
    date:$("itemDate").value,description:$("itemDescription").value.trim(),
    reporter:$("reporterName").value.trim(),email,status:"Active"
  };
  if(!listing.date){$("formError").textContent="Please select the date.";return;}
  if(new Date(listing.date+"T00:00:00")>new Date(new Date().toDateString())){$("formError").textContent="Date cannot be in the future.";return;}
  if(listings.some(x=>x.status==="Active"&&x.name.toLowerCase()===listing.name.toLowerCase()&&x.location.toLowerCase()===listing.location.toLowerCase()&&x.type===listing.type)){
    $("formError").textContent="A similar active listing already exists at this location.";return;
  }
  listings.push(listing);save();render();$("listingDialog").close();toast("Your listing has been published.");
});
$("listingGrid").addEventListener("click",event=>{
  const button=event.target.closest("button[data-action]");if(!button)return;
  const item=listings.find(x=>x.id===Number(button.dataset.id));if(!item)return;
  if(button.dataset.action==="contact"){
    const subject=encodeURIComponent(`CampusFind: ${item.type} item - ${item.name}`);
    const body=encodeURIComponent(`Hello ${item.reporter},\n\nI saw your CampusFind listing for "${item.name}". I would like to coordinate about this item.\n\nThank you.`);
    window.location.href=`mailto:${encodeURIComponent(item.email)}?subject=${subject}&body=${body}`;
  }
  if(button.dataset.action==="resolve"&&item.status!=="Resolved"){
    if(confirm(`Mark "${item.name}" as resolved? Only do this after the item has been safely returned or collected.`)){
      item.status="Resolved";save();render();toast("Listing marked as resolved.");
    }
  }
});
render();
