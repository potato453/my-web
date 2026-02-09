const peonyContainer = document.getElementById('peony-container'); // ดึง container ด้วย ID

function createSinglePeony() {
    const flowerDiv = document.createElement('div');
    flowerDiv.className = 'flower';

    let petalsHTML = '';
    
    // แบ่งเป็น 3 ชั้น ชั้นละ 12 กลีบ (รวม 36 กลีบ)
   const layers=[
    {className:'inner-layer', count: 19, bloom:15,depth:56,width:34,heigth:100},
    {className:'middle-layer', count:9, bloom:15,depth:56,width:34,heigth:100},
    {className:'outer-layer', count: 19 ,bloom:15,depth:56,width:34,heigth:100},
    {className:'little-layer', count: 15 ,bloom:15,depth:56,width:34,heigth:100},
    {className:'malu-layer', count: 9 ,bloom:15,depth:56,width:34,heigth:100},
     
    
     
   ]
 
   

    layers.forEach(layer => {
        for (let i = 0; i < layer.count; i++) {
            const angle = (360 / layer.count) * i;
            petalsHTML += `<div class="petal ${layer.className}" style="--angle: ${angle}deg"></div>`;
        }
    });

   
    flowerDiv.innerHTML = `
        ${petalsHTML}
        <div class="center"></div>
    `;
    peonyContainer.appendChild(flowerDiv);

    

   /*// เพิ่มต่อจากส่วนที่สร้างกลีบ (Petals)
const center = flowerDiv.querySelector('.center');
const stamenCount = 40; // จำนวนเส้นเกสร

for (let i = 0; i < stamenCount; i++) {
    const stamen = document.createElement('div');
    stamen.className = 'stamen';
    
    const angle = (360 / stamenCount) * i;
    const tilt = Math.random() * 20; // สุ่มองศาการงอน
    const height = 200; // สุ่มความยาวเกสร
    
    stamen.style.setProperty('--angle', `${angle}deg`);
    stamen.style.setProperty('--tilt', `${tilt}deg`);
    stamen.style.setProperty('--h', `${height}px`);
    stamen.style.animationDelay = `${Math.random() * 2}s`; // ให้มันขยับไม่พร้อมกัน
    
    center.appendChild(stamen);



} */

}

// เรียกใช้ฟังก์ชันสร้างดอกไม้แค่ครั้งเดียว
createSinglePeony();