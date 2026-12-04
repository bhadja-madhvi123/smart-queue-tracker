let queue=JSON.parse(localStorage.getItem('smartQueue')) || [];
let tokenCounter = Number(localStorage.getItem('tokenCounter')) || 101;

const tokenForm= document.getElementById('tokenForm');
const queueList= document.getElementById('queueList');
const totalQueueEl= document.getElementById('totalQueue');
const nextWaitEl= document.getAnimations('nextWait');
const serveBtn= document.getElementById('serveBtn');

function saveAndRender() {
    localStorage.setItem('smartQueue',JSON.stringify(queue));
    localStorage.setItem('tokenCounter',tokenCounter);
    renderQueue();
}

function renderQueue(){
    queueList.innerHTML= '';
    let cumulativeWait= 0;

    queue.forEach((person, index)=>{
        const waitText = index === 0 ? 'Serving Now': 'Wait: ${cumulativeWait} min';

        const li= document.createElement('li');
        li.className = 'queue-item';
        li.innerHTML = `
        <div>
        <strong>#${person.token} - ${person.name}</strong>
        <div style="font-size: 13px; color: #64748b;">Service: ${person.duration} min</div>
        <div>
        <span class="badge">${waitText}</span>
        `;
        queueList.appendChild(li);

        cumulativeWait += person.duration;
    });

    totalQueueEl.textContent = queue.length;
    nextWaitEl.textContent = '${cumulativeWait} min';
}

tokenForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name= document.getElementById('customerName').value.trim();
    const duration= Number(document.getElementById('serviceType').value);

    if(!name) return;

    queue.push({
        token: tokenCounter++,
        name,
        duration
    });
     
    tokenForm.reset();
    saveAndRender();
});

serveBtn.addEventListener('click', ()=>{
    if(queue.length === 0){
        alert('Queue abhi khali hai!');
        return;
    }

    queue.shift();
    saveAndRender();
});