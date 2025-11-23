import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reserver',
  imports: [ReactiveFormsModule],
  templateUrl: './reserver.html',
  styleUrl: './reserver.css',
})
export class Reserver  implements OnInit {
  guideForm!: FormGroup;
  demandesArray!: FormArray;  
  private fb: FormBuilder = inject(FormBuilder);

  ngOnInit(): void {
    this.guideForm = this.fb.group({
      demandes: this.fb.array([this.createDemande()])
    });
    this.demandesArray = this.guideForm.get('demandes') as FormArray; 
  }

  createDemande(): FormGroup {
    return this.fb.group({
      date: ['', Validators.required],
      lieu: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  addDemande(): void {
    this.demandesArray.push(this.createDemande());
  }

  removeDemande(index: number): void {
    this.demandesArray.removeAt(index);
  }

  onSubmit(): void {
    if (this.guideForm.invalid) {
      alert('Veuillez remplir correctement toutes les demandes.');
      return;
    }
    console.log(this.guideForm.value);
    alert('Demandes envoyées avec succès !');
  }
}
