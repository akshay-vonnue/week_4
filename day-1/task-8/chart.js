//  https://reintech.io/blog/data-visualization-canvas-dynamic-charts-graphs

let canvas = document.getElementById("canvas")
let context = canvas.getContext("2d") // paint brush

canvas.style.width = '800px'
canvas.style.height = '400px'



// canvas.backgroundColor = "cornflowerblue"
console.log(canvas)

const data = [
    {month:'JAN',sales:100},{month:'FEB',sales:150},{month:'MAR',sales:70},
    {month:'APR',sales:90},{month:'MAY',sales:600},{month:'JUN',sales:550},
    {month:'JUL',sales:641},{month:'AUG',sales:100},{month:'SEP',sales:400},
    {month:'OCT',sales:590},{month:'NOV',sales:160},{month:'DEC',sales:110},
]

const padding = { top:40,right:40,bottom:60,left:60 };
const chartWidth = 800 - padding.left - padding.right;
const chartHeight = 400 - padding.top - padding.bottom;

const maxValue = Math.max(...data.map(item => item.sales))
// console.log(maxValue)
const barWidth = chartWidth / data.length * 0.8
const barGap = chartWidth /data.length * 0.2
const valueScale = chartHeight / maxValue


// context.clearRect(0,0,800,400)


// chart drawing
function drawChart(ctx,data){

    // clear canvas
    ctx.clearRect(0,0,800,400)

    ctx.strokeStyle = `#333`;
    ctx.lineWidth = 2
    ctx.beginPath()

    ctx.moveTo(padding.left,padding.top)
    ctx.lineTo(padding.left,400-padding.bottom)
    ctx.lineTo(800 - padding.right,400-padding.bottom)
    ctx.stroke()

    data.forEach((item,index) => {
        const x = padding.left + index * (barWidth + barGap) + barGap / 2;
        const barHeight = item.sales * valueScale
        const y = 400 - padding.bottom - barHeight

        // draw bar
        const gradient = ctx.createLinearGradient(x,y,x,400 - padding.bottom)
        gradient.addColorStop(0, '#0a6cce');
        gradient.addColorStop(1, '#00eeff');  
        ctx.fillStyle = gradient 
        ctx.fillRect(x,y,barWidth,barHeight)  
        
        ctx.fillStyle = `#333`
        ctx.font = `12px Arial`
        ctx.textAlign = 'center'
        ctx.fillText(item.sales.toLocaleString(),x+barWidth/2,y-5)

        ctx.fillText(item.month,x+barWidth/2,400-padding.bottom+20)


        // y-axis labels
        const ySteps = 5
        for(i=0;i<=ySteps;i++){
            const value = (maxValue / ySteps) * i;
            const y = 400 - padding.bottom - (value * valueScale)

            ctx.fillStyle = `#666`
            ctx,font = `11px Arial`
            ctx.textAlign = `right`
            ctx.fillText(value.toLocaleString(),padding.left - 10 ,y+4)
        }

    });
}

// drawChart(context,data)

function animateBarChart(ctx,data,duration = 1000){

    const startTime = performance.now()
    console.log(startTime)

    function animate(currentTime){
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed/duration,1)

        const easeOutQuad = t => t * (2-t)
        const easedProgress = easeOutQuad(progress)

        ctx.clearRect(0,0,800,400)

        ctx.strokeStyle = `#333`;
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(padding.left,padding.top)
        ctx.lineTo(padding.left,400-padding.bottom)
        ctx.lineTo(800 - padding.right,400-padding.bottom)
        ctx.stroke()

        // // drawAxes(ctx)
        // ctx.fillStyle = `#333`
        // ctx.font = `12px Arial`
        // ctx.textAlign = 'center'
        // ctx.fillText(data.sales.toLocaleString(),x+barWidth/2,y-5)

        // ctx.fillText(data.month,x+barWidth/2,400-padding.bottom+20)


        // // y-axis labels
        // const ySteps = 5
        // for(i=0;i<=ySteps;i++){
        //     const value = (maxValue / ySteps) * i;
        //     const y = 400 - padding.bottom - (value * valueScale)

        //     ctx.fillStyle = `#666`
        //     ctx,font = `11px Arial`
        //     ctx.textAlign = `right`
        //     ctx.fillText(value.toLocaleString(),padding.left - 10 ,y+4)
        // }

        data.forEach((item, index) => {
          const x = padding.left + index * (barWidth + barGap) + barGap / 2;
          const finalHeight = item.sales * valueScale;
          const currentHeight = finalHeight * easedProgress;
          const y = 400 - padding.bottom - currentHeight;
            
          const gradient = ctx.createLinearGradient(x, y, x, 400 - padding.bottom);
          gradient.addColorStop(0, '#4A90E2');
          gradient.addColorStop(1, '#357ABD');
          ctx.fillStyle = gradient;
          ctx.fillRect(x, y, barWidth, currentHeight);
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          // Animation complete - draw final labels
          drawDataLabels(ctx, data);
        }
    }
    requestAnimationFrame(animate)
}

animateBarChart(context,data)


function drawDataLabels(ctx,data){
    data.forEach((item,index) => {
        const x = padding.left + index * (barWidth + barGap) + barGap / 2;
        const barHeight = item.sales * valueScale
        const y = 400 - padding.bottom - barHeight
        
        ctx.fillStyle = `#333`
        ctx.font = `12px Arial`
        ctx.textAlign = 'center'
        ctx.fillText(item.sales.toLocaleString(),x+barWidth/2,y-5)

        ctx.fillText(item.month,x+barWidth/2,400-padding.bottom+20)


        // y-axis labels
        const ySteps = 5
        for(i=0;i<=ySteps;i++){
            const value = (maxValue / ySteps) * i;
            const y = 400 - padding.bottom - (value * valueScale)

            ctx.fillStyle = `#666`
            ctx,font = `11px Arial`
            ctx.textAlign = `right`
            ctx.fillText(value.toLocaleString(),padding.left - 10 ,y+4)

            ctx.strokeStyle = `#e0e0e0`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(padding.left,y)
            ctx.lineTo(800 - padding.right,y)
            ctx.stroke()

        }
    });
}


// hover  movement

// Track hover state
let hoveredBar = null;

canvas.addEventListener('mousemove', (event) => {
    // console.log(event)
  const rect = canvas.getBoundingClientRect();
    //console.log(typeof rect)
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;


  
  // Check each bar for hover
  let newHoveredBar = null;
  data.forEach((item, index) => {
    const barX = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = item.sales * valueScale;
    const barY = 400 - padding.bottom - barHeight;
    
    if (x >= barX && x <= barX + barWidth && 
        y >= barY && y <= 400 - padding.bottom) {
      newHoveredBar = index;
    }
  });
  
  // Redraw if hover state changed
  if (newHoveredBar !== hoveredBar) {
    hoveredBar = newHoveredBar;
    redrawChart(context,data);
  }
});

function redrawChart(ctx,data) {
  drawChart(ctx, data);
  
  // Draw tooltip for hovered bar
  if (hoveredBar !== null) {
    const item = data[hoveredBar];
    const barX = padding.left + hoveredBar * (barWidth + barGap) + barGap / 2;
    const barHeight = item.sales * valueScale;
    const barY = 400 - padding.bottom - barHeight;
    
    // Tooltip background
    const tooltipText = `${item.month}: $${item.sales.toLocaleString()}`;
    ctx.font = '14px Arial';
    const textWidth = ctx.measureText(tooltipText).width;
    const tooltipX = barX + barWidth / 2 - textWidth / 2 - 10;
    const tooltipY = barY - 40;
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(tooltipX, tooltipY, textWidth + 20, 30);
    
    // Tooltip text
    ctx.fillStyle = '#FFF';
    ctx.textAlign = 'center';
    ctx.fillText(tooltipText, barX + barWidth / 2, tooltipY + 20);
  }
}

document.querySelector("#export-button").addEventListener('click',()=>{
    downloadFileAsPNG()
})

function downloadFileAsPNG(){
    var link = document.createElement("a")
    link.download = 'sales.png'
    link.href = canvas.toDataURL('img/png',1)
    link.click()
}