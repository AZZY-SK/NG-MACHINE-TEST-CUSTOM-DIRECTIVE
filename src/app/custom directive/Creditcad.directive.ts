
import { Directive, OnInit, ElementRef,Renderer2, HostListener } from "@angular/core";
// import { join } from "path";


 @Directive({
      selector:'[Credit]'
 })


export class Creditcarddirective implements OnInit{
          
        constructor(private el:ElementRef,
            private rendere:Renderer2
        ){
                
        }

        @HostListener('keyup',['$event'])
            validation(eve:Event){
                  let input=(eve.target as HTMLInputElement)

                  let value=input.value.replace(/\s/g,'')

                    if(value.length>16){
                     value=value.substring(0,16)

                    }

                     //check validation 
                  
                     if(/[^\d]/.test(value)){
                           input.nextElementSibling?.classList.remove('d-none')
                     }else{
                         input.nextElementSibling?.classList.add('d-none')
                     }

                input.value=this.charseperate(value)
                 

                //   console.log(value)
            }


            charseperate(value:string){
                 
                let arr:Array<string>=[]
                  for(let i=0;i<value.length;i+=4){
                       arr.push(value.slice(i,i+4))
                  };
                    return arr.join(' ')
            }



    ngOnInit(): void {
        
    }
        
}