import  hydrostaticSvg from '@/static/hydrostatic.svg'  //水准仪
import getStressometerSvg from '@/static/getStressometer.svg'  //应力器
import  inclinatorSvg   from '@/static/inclinator.svg' //倾角仪
import  sensorSvg    from '@/static/sensor.svg'  //传感器
import  anemoscopeSvg    from '@/static/anemoscope.svg' //风向仪

export const deviceIcon=(deviceName)=>{
    
    const iconMap=new Map([
        [/水准仪/g ,hydrostaticSvg],
        [/应力器/g,getStressometerSvg],
        [/倾角仪/g,inclinatorSvg],
        [/传感器/g, sensorSvg],
        [/风向仪/g,anemoscopeSvg ]
    ])
    
    for(let [regex,icon] of iconMap){
        if(regex.test(deviceName)){
            return icon
        }
    }
}