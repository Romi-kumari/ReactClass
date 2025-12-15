import sty from './CSSModule.module.css'
import sty1 from './CSSModule1.module.css'
console.log(sty);
console.log(sty1);
//in modules css we will use .module.css extension, it creates a separate id so no overwriting is not there!
function CSSModule(){
    return(
        <div className={sty1.mystyle}>
            This is module CSS!
        </div>
    )
}
export default CSSModule;