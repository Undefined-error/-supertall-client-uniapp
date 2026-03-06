export const timeFormatter=(timestamp)=>{
    
   if(!timestamp){
       return '未知时间'
   }
   
   let date = new Date(timestamp);
   let year = date.getFullYear();
   let month = date.getMonth() + 1;
   let day = date.getDate();
   let hour = date.getHours();
   let minute = date.getMinutes();
   let second = date.getSeconds();
   return `${year}/${month}/${day} ${hour}:${minute}:${second}`
}

export const timeFormatter1=(timestamp)=>{
    
   if(!timestamp){
       return '未知时间'
   }
   
   let date = new Date(timestamp);
   let year = date.getFullYear();
   let month = date.getMonth() + 1;
   let day = date.getDate();
   return `${year}/${month}/${day}`
}