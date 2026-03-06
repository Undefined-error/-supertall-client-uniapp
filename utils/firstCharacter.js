//获取名字的第一个字
export const firstCharacter=(name)=>{
        if(typeof name === 'string'){
                return name.split('')[0];
        } else {
                return null;
        }
}