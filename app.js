const HR_QUESTIONS = [
"Tell us about yourself and how you got started with blockchain and smart contract development.",
"Why are you interested in a Solidity smart contract developer role?",
"What happens when a user submits a transaction to an Ethereum smart contract?",
"Which Solidity concepts do you feel most confident using, and which are you still improving?",
"Walk us through one smart contract project you have built. What problem does it solve?",
"What was the most difficult bug or technical issue you faced in a project, and how did you solve it?",
"How do you approach learning a new protocol, library, or blockchain development tool?",
"What is the difference between a view function and a pure function?",
"How do you make sure a smart contract is tested before deployment?",
"What would you do if you discovered a critical vulnerability in a contract shortly before launch?",
"How would you explain reentrancy to a non-technical teammate?",
"Tell us about a time you received feedback on your code. How did you respond?",
"How do you prioritize security, gas efficiency, readability, and delivery time when they conflict?",
"What do you do when you are stuck on a problem and documentation is unclear?",
"How would you review a pull request that you disagree with technically?",
"What does writing maintainable smart contract code mean to you?",
"How do you keep up with changes in Solidity, Ethereum, and smart contract security?",
"What role do unit tests, integration tests, and fork tests play in your workflow?",
"Describe a project where you had to understand code written by someone else.",
"What would you do if you were assigned a task involving a protocol you had never used before?",
"What are your strongest qualities as a junior developer?",
"What is one technical weakness you are actively working to improve?",
"How would you communicate a delay caused by an unexpected technical blocker?",
"Why should a team consider you for this role even if you have limited professional experience?",
"What are your career goals for the next two years in smart contract development?"
];

const MCQS = [
["Which data location is generally used for a temporary reference to function arguments that avoids copying where possible?","storage","memory","calldata","stack",2],
["What is the default visibility of a state variable in Solidity?","public","private","internal","external",2],
["Which operation sends a low-level call and returns a success flag plus returned data?","transfer","send","call","delegatecall",2],
["What does the Checks-Effects-Interactions pattern primarily help prevent?","Integer overflow","Reentrancy","Front-running","Timestamp manipulation",1],
["Which Solidity version introduced built-in overflow and underflow checks by default?","0.4.26","0.6.0","0.8.0","0.8.19",2],
["What does msg.sender represent?","The transaction gas price","The immediate caller of the current message","The transaction origin in all cases","The contract's deployer only",1],
["What does address(this).balance return?","The caller's ETH balance","The current contract's ETH balance","The total ETH supply","The current block reward",1],
["Which keyword prevents a state variable from being modified after construction?","constant","immutable","sealed","static",1],
["What is the purpose of an event in Solidity?","To return values from a function","To write searchable logs to transaction receipts","To store private data on-chain","To create a new contract",1],
["Which function selector is derived from a function signature?","The first 4 bytes of keccak256 of the canonical signature","The last 4 bytes of the contract address","The first 32 bytes of msg.data","A random 4-byte value",0],
["What does delegatecall preserve from the caller's context?","The callee's storage and address","The caller's storage and address context","The original transaction sender only","The callee's balance only",1],
["What is the main danger of delegatecall to an untrusted target?","It always costs more gas","It can modify the caller's storage","It prevents event emission","It disables revert handling",1],
["Which is a common use of a mapping?","Iterating all keys automatically","Associating keys with values","Sorting records on-chain","Storing dynamically sized structs in contiguous memory",1],
["What does an external function visibility allow?","Only calls from within the same contract","Calls from outside the contract; internal calls require this or another route","Only calls from derived contracts","No calls through interfaces",1],
["What is the purpose of the receive() function?","Handle plain ETH transfers with empty calldata","Handle every unknown function selector","Return the contract's ETH balance","Receive ERC-20 tokens",0],
["Which statement about selfdestruct is safest for modern Solidity/Ethereum assumptions?","It always deletes all code and storage immediately","Its behavior changed under EIP-6780; don't rely on old deletion semantics","It transfers ERC-20 balances automatically","It can only be called by the deployer",1],
["What does Foundry's forge test command do?","Deploys to mainnet","Runs Solidity tests","Verifies a contract on Etherscan","Starts an Anvil node only",1],
["In Foundry, what is the typical purpose of vm.prank(address)?","Warp block timestamp","Set the next call's msg.sender","Fund an address with ETH","Expect a revert",1],
["Which cheatcode changes the block timestamp in a Foundry test?","vm.roll","vm.warp","vm.deal","vm.assume",1],
["What does vm.expectRevert() help test?","Gas refunds","Expected reverting behavior","Event indexing","Contract bytecode size",1],
["What is a fork test?","A test that runs only on a private chain with no state","A test against a forked network state, often using an RPC endpoint","A test that deploys two copies of every contract","A test that cannot make external calls",1],
["What is the main purpose of an invariant test?","Check one fixed example only","Check properties that should remain true across many generated call sequences","Measure deployment gas only","Replace all unit tests",1],
["Which ERC standard defines a common fungible token interface?","ERC-721","ERC-1155","ERC-20","ERC-4626",2],
["Which ERC standard is commonly used for non-fungible tokens?","ERC-20","ERC-721","ERC-777 only","ERC-4626",1],
["What is the purpose of the ERC-20 approve/allowance mechanism?","Allow a spender to transfer up to an approved amount","Mint tokens to any address","Freeze a wallet","Set token decimals",0],
["Why can relying only on ERC-20 transfer return values be unsafe with non-standard tokens?","Some tokens return no boolean value","All tokens return false","Transfers always revert","The EVM ignores return data",0],
["What does SafeERC20 help address?","Gas estimation for ETH transfers","Compatibility with tokens that return false or no return data","Automatic token price feeds","ERC-721 metadata",1],
["What is a flash loan?","A loan that must be repaid within the same transaction","A loan with a fixed 30-day term","A loan that requires no liquidity","A loan that cannot be arbitraged",0],
["What is oracle manipulation?","Changing a contract's source code after deployment","Manipulating the data source or market inputs used by a protocol","Changing a wallet password","Reducing transaction calldata",1],
["Why are spot prices from a single DEX pool often unsafe as an oracle?","They cannot be read by contracts","They may be manipulated within a transaction or over a short window","They are always denominated in ETH","They update only once per year",1],
["What does a reentrancy guard typically do?","Prevents a function from being entered again before the first call completes","Stops all external calls permanently","Blocks transactions from contract accounts","Makes every function view",0],
["What is front-running in a public mempool context?","A validator or searcher places a transaction ahead of a pending transaction to benefit","A user sends a transaction with too little gas","A contract calls itself recursively","A block is reorganized",0],
["What does the Checks-Effects-Interactions pattern recommend?","External calls before state changes","Validate conditions, update state, then make external calls","Use delegatecall for every transfer","Avoid require statements",1],
["What is a pull-payment pattern?","The contract pushes funds to every user automatically","Users withdraw funds themselves after credit is recorded","All payments are sent to the owner","Payments are stored only in events",1],
["What is the purpose of a timelock in governance or admin operations?","Increase block gas limit","Delay execution to provide transparency and reaction time","Make transactions private","Prevent all upgrades",1],
["What is an upgradeable proxy generally used for?","Change contract logic while keeping a stable proxy address and storage","Reduce every transaction to zero gas","Make storage immutable","Remove the need for access control",0],
["Why must proxy storage layout be handled carefully?","Slots are encrypted","Incompatible layout changes can corrupt or reinterpret stored state","The compiler randomizes slots on each call","Proxies cannot store state",1],
["What is the role of an implementation contract in a typical proxy pattern?","It holds the user's private keys","It contains logic executed via delegatecall in the proxy context","It stores all ETH outside the proxy","It signs transactions for the proxy",1],
["What does Ownable provide?","A standard single-owner access-control mechanism","A decentralized voting system","Automatic multi-signature security","An oracle implementation",0],
["Why is least-privilege access control important?","It makes deployment cheaper in every case","It limits each role to only the permissions it needs","It allows everyone to call admin functions","It eliminates the need for tests",1],
["What is Chainlink CCIP designed to provide?","Cross-chain messaging and token transfer infrastructure","A Solidity compiler","An Ethereum L2 execution client","A wallet recovery service",0],
["In a cross-chain message flow, what is the destination chain responsible for?","Ignoring messages from routers","Validating and processing the received message according to the receiver and protocol rules","Rewriting the source chain state","Guaranteeing zero latency",1],
["Why should cross-chain applications consider message replay protection?","Messages are always delivered exactly once by every transport","A duplicate message must not cause the same action to execute twice","Replay protection reduces token decimals","It prevents users from signing transactions",1],
["What is a rate limiter in a token bridge commonly used for?","Limit token decimals","Cap transfer volume over a configured time window","Set the destination gas price","Choose the bridge owner",1],
["What does a rebase token commonly change?","The number of tokens held by accounts through balance scaling or accounting","The token contract address every block","The ERC-20 name after each transfer","The EVM gas schedule",0],
["Why might a rebase-token design store an individual user's interest rate at deposit time?","To preserve the user's agreed rate rather than applying later global rate changes retroactively","To make balances public","To avoid ERC-20 approvals","To remove rounding errors entirely",0],
["What is a key consideration when using Chainlink price feeds?","Ignore decimals and timestamps","Validate answer freshness, round completeness, and feed decimals","Assume every feed uses 18 decimals","Use the feed address as the price",1],
["What does a stale oracle answer mean?","The answer is too old to be safely relied on under the protocol's freshness rules","The answer is negative","The feed has no decimals","The contract is not verified",0],
["What is slippage in a token swap?","Difference between expected and executed price due to market movement/impact","The gas used by an ERC-20 approval","A failed signature","The number of confirmations",0],
["Which practice is best before deploying a contract that controls user funds?","Only test the happy path","Run unit, integration, fuzz/invariant tests, review access control and external-call assumptions","Rely only on successful compilation","Skip testing if the code is short",1]
].map((q,i)=>({id:i+1,text:q[0],options:q.slice(1,5),correct:q[5]}));

const PRACTICAL = [
{title:"Code review: identify the vulnerability",prompt:"Review the contract below. Identify the primary vulnerability, explain the exact attack sequence, and provide a corrected implementation or a minimal patch. Mention any additional design issues you notice.",code:`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleVault {
    mapping(address => uint256) public balances;

    function deposit() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");

        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");

        balances[msg.sender] -= amount;
    }
}`},
{title:"Solidity coding task: ETH staking vault",prompt:"Implement a simplified ETH staking contract. Users can stake ETH, withdraw their own stake, and the owner can read the total amount staked. Include suitable events, custom errors or require checks, and safe state-update ordering. State any assumptions. Write a complete Solidity contract.",code:null},
{title:"Foundry testing task",prompt:"Write a Foundry test plan and representative Solidity tests for your staking contract from Task 2. Include at least: successful deposit, zero-value deposit rejection (if you enforce it), successful withdrawal, withdrawal by a user with no stake, and an invariant or property you would test. Show the relevant test code and explain any cheatcodes used.",code:null},
{title:"Protocol design: collateralized lending",prompt:"Design a high-level architecture for a simple overcollateralized lending protocol. Explain the main contracts/modules, collateral valuation, health factor, liquidation flow, oracle failure handling, access control, and the most important security risks. You may use pseudocode or a diagram in text.",code:null},
{title:"Cross-chain debugging scenario",prompt:"A user deposits 100,000 units of a rebase token on Chain A and requests a bridge transfer to Chain B. The source-side transaction succeeds, but the destination balance remains zero after the test helper reports message routing. Give a systematic debugging checklist. Discuss message status, source/destination pool configuration, token decimals and amounts, roles, rate limits, fork switching, receiver logic, and how you would isolate the failure in a Foundry test.",code:null}
];

const SECTIONS = {
 hr:{kicker:"ROUND 01 · INTRODUCTION & BEHAVIOURAL",title:"HR / Introduction Round",description:"Tell us about your background, motivation, and how you approach engineering work.",count:"25 QUESTIONS"},
 mcq:{kicker:"ROUND 02 · SOLIDITY, EVM, SECURITY & TOOLING",title:"Technical Multiple-Choice Round",description:"Choose the single best answer for each question. Each question is worth one point.",count:"50 QUESTIONS"},
 practical:{kicker:"ROUND 03 · ENGINEERING & PROBLEM SOLVING",title:"Practical / Hiring Committee Round",description:"Demonstrate how you reason about vulnerabilities, implementation, testing, and protocol design.",count:"5 TASKS"}
};
const STORAGE_KEY = "blockhire_solidity_assessment_v1";
let state = {started:false,section:"hr",answers:{hr:{},mcq:{},practical:{}},candidate:{},deadline:null};
let timerInterval = null;
const $ = id => document.getElementById(id);
const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function loadState(){try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));if(saved&&saved.answers)state={...state,...saved};}catch(e){}}
function saveState(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));$("save-status").textContent="✓ Saved locally · "+new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});}catch(e){$("save-status").textContent="Autosave unavailable in this browser";}}
function answeredCount(){return Object.values(state.answers).reduce((sum,section)=>sum+Object.values(section).filter(v=>v!==""&&v!==null&&v!==undefined).length,0);}
function totalAnswered(){const n=answeredCount();$("progress-label").textContent=n+" / 80 answered";$("progress-bar").style.width=(n/80*100)+"%";}
function render(){
 const key=state.section,meta=SECTIONS[key],container=$("question-container");
 $("section-kicker").textContent=meta.kicker;$("section-title").textContent=meta.title;$("section-description").textContent=meta.description;$("section-count").textContent=meta.count;
 document.querySelectorAll(".nav-tab").forEach(b=>b.classList.toggle("active",b.dataset.section===key));
 if(key==="hr") container.innerHTML=HR_QUESTIONS.map((q,i)=>textCard("hr",i+1,q,"Write a clear, specific answer. Use examples from your own work where possible.")).join("");
 if(key==="mcq") container.innerHTML=MCQS.map((q,i)=>mcqCard(q,i)).join("");
 if(key==="practical") container.innerHTML=PRACTICAL.map((q,i)=>practicalCard(q,i)).join("");
 bindAnswerInputs();$("previous-section").disabled=key==="hr";$("previous-section").style.opacity=key==="hr"?.45:1;$("next-section").textContent=key==="practical"?"Review & download →":"Next section →";totalAnswered();
}
function textCard(section,id,title,hint){return `<article class="question-card"><div class="question-top"><div class="q-number">${String(id).padStart(2,"0")}</div><div class="q-body"><div class="q-title">${escapeHTML(title)}</div><div class="q-hint">${escapeHTML(hint)}</div><textarea class="answer-area" data-section="${section}" data-id="${id}" placeholder="Type your answer here...">${escapeHTML(state.answers[section][id]||"")}</textarea></div></div></article>`;}
function mcqCard(q,i){const selected=state.answers.mcq[q.id]??"";return `<article class="question-card"><div class="question-top"><div class="q-number">${String(i+1).padStart(2,"0")}</div><div class="q-body"><div class="q-title">${escapeHTML(q.text)}</div><div class="options">${q.options.map((option,j)=>`<label class="option"><input type="radio" name="mcq-${q.id}" data-section="mcq" data-id="${q.id}" value="${j}" ${String(selected)===String(j)?"checked":""}><span><strong>${"ABCD"[j]}.</strong> ${escapeHTML(option)}</span></label>`).join("")}</div></div></div></article>`;}
function practicalCard(q,i){let code=q.code?`<pre style="white-space:pre-wrap;overflow:auto;background:#091321;border:1px solid #293b52;border-radius:8px;padding:14px;color:#b8d7ce;font:11px/1.6 ui-monospace,monospace;margin:10px 0 14px">${escapeHTML(q.code)}</pre>`:"";return `<article class="question-card"><div class="question-top"><div class="q-number">P${i+1}</div><div class="q-body"><div class="q-title">${escapeHTML(q.title)}</div><div class="q-hint">${escapeHTML(q.prompt)}</div>${code}<textarea class="answer-area" style="min-height:190px" data-section="practical" data-id="${i+1}" placeholder="Write your solution, code, reasoning, and assumptions here...">${escapeHTML(state.answers.practical[i+1]||"")}</textarea></div></div></article>`;}
function bindAnswerInputs(){document.querySelectorAll("[data-section][data-id]").forEach(input=>{input.addEventListener(input.type==="radio"?"change":"input",()=>{const section=input.dataset.section,id=input.dataset.id;state.answers[section][id]=input.type==="radio"?input.value:input.value;saveState();totalAnswered();});});}
function showAssessment(){ $("welcome").classList.add("hidden");$("assessment").classList.remove("hidden");$("candidate-display").textContent=state.candidate.name||"Candidate";render();if(state.deadline)startTimer();}
function startTimer(){clearInterval(timerInterval);const tick=()=>{const remaining=Math.max(0,Math.floor((state.deadline-Date.now())/1000));const h=String(Math.floor(remaining/3600)).padStart(2,"0"),m=String(Math.floor(remaining%3600/60)).padStart(2,"0"),s=String(remaining%60).padStart(2,"0");$("timer").textContent=h+":"+m+":"+s;if(remaining===0){$("timer").style.color="#ffbd75";clearInterval(timerInterval);}};tick();timerInterval=setInterval(tick,1000);}
function go(section){state.section=section;saveState();render();window.scrollTo({top:0,behavior:"smooth"});}
function downloadAnswers(){const payload={assessment:"Solidity Smart Contract Developer Assessment",version:1,notice:"Independent practice assessment; not an employer-issued test.",candidate:state.candidate,submittedAt:new Date().toISOString(),timeLimit:"3 hours 30 minutes",answers:state.answers,questionnaire:{hrQuestions:HR_QUESTIONS,mcqs:MCQS.map(({id,text,options})=>({id,text,options})),practicalTasks:PRACTICAL}};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="solidity-assessment-answers-"+(state.candidate.name||"candidate").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-")+".json";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);$("save-status").textContent="✓ Answer file downloaded";}

loadState();
$("candidate-date").value=state.candidate.date||new Date().toISOString().slice(0,10);
if(state.started){$("candidate-name").value=state.candidate.name||"";$("candidate-email").value=state.candidate.email||"";}
$("candidate-form").addEventListener("submit",e=>{e.preventDefault();state.candidate={name:$("candidate-name").value.trim(),email:$("candidate-email").value.trim(),date:$("candidate-date").value};if(!state.started||!state.deadline)state.deadline=Date.now()+3.5*60*60*1000;state.started=true;saveState();showAssessment();});
document.querySelectorAll(".nav-tab").forEach(b=>b.addEventListener("click",()=>go(b.dataset.section)));
$("previous-section").addEventListener("click",()=>go(state.section==="practical"?"mcq":"hr"));
$("next-section").addEventListener("click",()=>{if(state.section==="hr")go("mcq");else if(state.section==="mcq")go("practical");else downloadAnswers();});
$("download-btn").addEventListener("click",downloadAnswers);
if(state.started)showAssessment();
