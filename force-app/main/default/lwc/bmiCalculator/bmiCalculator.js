import { LightningElement } from 'lwc';
import bmiBackgroundImage from '@salesforce/resourceUrl/bmiBackgroundImage';


export default class BmiCalculator extends LightningElement {
  bmiUrl = bmiBackgroundImage;

  connectedCallback(){
    console.log(this.bmiUrl);
  }
}