
import { ElementRef,Renderer2,Directive,HostListener,OnInit, HostBinding, Input } from "@angular/core";

@Directive({
     selector:'[styledirective]'
})

export class StyleDirective implements OnInit{
         @Input()hover:any
        constructor(private renderer:Renderer2,
            private el:ElementRef
        ){
              this.renderer.setStyle(this.el.nativeElement,'background','grey')
        }
        
        @HostListener('mouseenter')
                 changestyle(){
                     this.renderer.setStyle(this.el.nativeElement,'background','red')
                 }

        @HostListener('mouseout')
             changestyleonmouseout(){
                  this.renderer.setStyle(this.el.nativeElement,'background','grey')
             }

               ngOnInit(){
             
               }


               @HostBinding('style.background-color')
               bgcolor:string='grey'



               @HostListener('mouseover')
                   xyz(){
                     this.hover=this.bgcolor 
                  }
        }         

     
