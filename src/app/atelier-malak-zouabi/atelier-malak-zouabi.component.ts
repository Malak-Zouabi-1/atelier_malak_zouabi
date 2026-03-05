import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AtelierMalakZouabiService } from '../services/atelier-malak-zouabi.service';
import { AtelierMalakZouabi } from '../models/atelier-malak-zouabi';

@Component({
  selector: 'app-atelier-malak-zouabi',
  templateUrl: './atelier-malak-zouabi.component.html',
  styleUrls: ['./atelier-malak-zouabi.component.css']
})
export class AtelierMalakZouabiComponent implements OnInit {
  ateliers: AtelierMalakZouabi[] = [];
  atelierForm: FormGroup;
  isEditMode: boolean = false;
  selectedAtelierId: string | null = null;
  
  constructor(
    private fb: FormBuilder,
    private atelierService: AtelierMalakZouabiService
  ) {
    this.atelierForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(5)]],
      emailFormateur: ['', [Validators.required, Validators.email]],
      nbrParticipant: [0, [Validators.required, Validators.min(16)]], // Greater than 15 means min 16
      statut: [true]
    });
  }

  ngOnInit(): void {
    this.loadAteliers();
  }

  loadAteliers(): void {
    this.atelierService.getAteliers().subscribe(data => {
      this.ateliers = data;
    });
  }

  onSubmit(): void {
    if (this.atelierForm.valid) {
      const atelier: AtelierMalakZouabi = this.atelierForm.value;
      if (this.isEditMode && this.selectedAtelierId) {
        atelier.id = this.selectedAtelierId;
        this.atelierService.updateAtelier(atelier).subscribe(() => {
          this.loadAteliers();
          this.resetForm();
        });
      } else {
        this.atelierService.addAtelier(atelier).subscribe(() => {
          this.loadAteliers();
          this.resetForm();
        });
      }
    }
  }

  editAtelier(atelier: AtelierMalakZouabi): void {
    this.isEditMode = true;
    this.selectedAtelierId = atelier.id;
    this.atelierForm.patchValue(atelier);
  }

  deleteAtelier(id: string): void {
    this.atelierService.deleteAtelier(id).subscribe(() => {
      this.loadAteliers();
    });
  }

  resetForm(): void {
    this.isEditMode = false;
    this.selectedAtelierId = null;
    this.atelierForm.reset({ statut: true });
  }
}
