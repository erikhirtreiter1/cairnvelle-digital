"use strict";
document.querySelectorAll("[data-estimator]").forEach(form=>{
 const output=form.querySelector("output");
 const update=()=>{const base=Number(form.querySelector("select").value);const extras=[...form.querySelectorAll("input[type=checkbox]:checked")].reduce((sum,x)=>sum+Number(x.value),0);output.textContent=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(base+extras);};
 form.addEventListener("change",update);update();
});
const inquiry=document.querySelector("#project-intake");
if(inquiry){const link=inquiry.querySelector("[data-email]");const update=()=>{const fields=[...inquiry.querySelectorAll("input,select,textarea")];const body=fields.map(f=>f.dataset.label+": "+f.value).join("\n");link.href="mailto:general@cairnvelle.com?subject="+encodeURIComponent("Website project inquiry")+"&body="+encodeURIComponent(body);};inquiry.addEventListener("input",update);inquiry.addEventListener("change",update);update();}

if(inquiry){document.querySelectorAll("[data-package],[data-care]").forEach(button=>button.addEventListener("click",()=>{const field=inquiry.querySelector(button.dataset.package?'select[data-label="Package"]':'select[data-label="Monthly care"]');const value=button.dataset.package||button.dataset.care;if(field&&[...field.options].some(o=>o.value===value)){field.value=value;field.dispatchEvent(new Event("change",{bubbles:true}));}}));}
