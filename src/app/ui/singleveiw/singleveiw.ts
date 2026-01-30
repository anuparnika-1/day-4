import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-singleveiw',
  imports: [],
  templateUrl: './singleveiw.html',
  styleUrl: './singleveiw.css',
})
export class singleveiw {
singleproduct:any;
  constructor(private route:ActivatedRoute,private apiservice:Apiservice){}

ngOnInIt()
{
//parameter mapping 
const productid=this.route.snapshot.paramMap.get('titileid');
   
if(productid)
{
 this.apiservice.getsingleproducts(productid).subscribe((data)=>{
this.singleproduct=data;
//console.log(data);
});
}
}
}
