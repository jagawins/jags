import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import articleContent from "./TheNumberThatLooksFine.content.html?raw";
import "./TheNumberThatLooksFine.css";

const url = "https://jagmariappan.com/writing/the-number-that-looks-fine";
const description = "Three health data queries, 100,000 synthetic patients, and three silent errors. Explore interactive figures on gout, glucose units, and cervical screening.";

const TheNumberThatLooksFine = () => {
  const articleRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;

const $=(x: string)=>root.querySelector<HTMLElement & HTMLInputElement>('#'+x)!,n=x=>Math.round(x).toLocaleString('en-US');
const row=(l,w,t,ok=false)=>`<div class="row"><span>${l}</span><div class="track"><div class="bar ${ok?'ok':''}" style="width:${w}%"></div></div><output>${t}</output></div>`;
// E[p(1-p)^L] for p ~ Beta(3m, 3(1-m))
const E=(m,L)=>{const a=3*m,b=3-a;let r=a/3;for(let k=0;k<L;k++)r*=(b+k)/(4+k);return r};
function draw(){
 const v=Number($('v').value)/100,i=Number($('i').value)/100,T=1e5*i,L=[0,1,2,3,5,10].map(l=>[l,T+3900*E(v,l)]),M=L[0][1];
 $('vo').textContent=$('v').value+'%';$('io').textContent=(+$('i').value).toFixed(2)+'%';
 $('f1').innerHTML=row('Truth',T/M*100,n(T),true)+L.map(([l,c])=>row(l?l+(l>1?' years':' year'):'No look-back',c/M*100,n(c))).join('');
 $('s1').innerHTML=`With no look-back, the count is <b>${(M/T).toFixed(1)} times</b> the truth.`;
 const m=Number($('m').value)/100,g=8.94,q=g*(1-m);$('mo').textContent=$('m').value+'%';
 $('f2').innerHTML=row('Truth',g*9,g.toFixed(1)+'%',true)+row('One cutoff',q*9,q.toFixed(1)+'%');
 $('s2').innerHTML=`The single cutoff misses <b>${Math.round(m*100)}%</b> of the people it should flag.`;
 const h=Number($('h').value)/100,s=75*(1-h);$('ho').textContent=$('h').value+'%';
 $('f3').innerHTML=row('Truth',75,'75.0%',true)+row('All women',s,s.toFixed(1)+'%');
 $('s3').innerHTML=`The quick rate is <b>${(75-s).toFixed(1)} points</b> too low.`;
}
const inputs = root.querySelectorAll('input');
inputs.forEach(e=>e.addEventListener('input',draw));draw();
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText($('cite').textContent);$('copy-status').textContent='Citation copied'}catch{$('copy-status').textContent='Select the text above to copy'}};

return () => { inputs.forEach(e=>e.removeEventListener('input',draw)); $('cp').onclick=null; };

  }, []);

  return (
    <Layout>
      <SEO title="The number that looks fine | Jag Mariappan" description={description}
        keywords="research computing, healthcare AI, clinical data analysis, synthetic patients, gout incidence, look-back, glucose units, cervical screening, denominator errors"
        url={url} type="article" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org", "@type": "Article",
          headline: "The number that looks fine", description, url,
          mainEntityOfPage: url, inLanguage: "en",
          author: { "@type": "Person", name: "Jag Mariappan", url: "https://jagmariappan.com/about" },
          about: ["Research computing", "Clinical data quality", "Healthcare AI"],
        })}</script>
      </Helmet>
      <article ref={articleRef} className="number-article" aria-label="The number that looks fine">
        <Link to="/writing" className="back-link"><ArrowLeft size={16} />Back to Writing &amp; Insights</Link>
        {/* Trusted, source-controlled article content. Scripts are excluded; interactions are managed above. */}
        <div dangerouslySetInnerHTML={{ __html: articleContent }} />
      </article>
    </Layout>
  );
};

export default TheNumberThatLooksFine;
