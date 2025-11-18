import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ necesario para standalone
import { ModelService } from '../../services/model.service';

@Component({
  selector: 'app-predictor',
  standalone: true,                 // ✅ marca como standalone
  imports: [CommonModule],         // ✅ importa módulos necesarios
  templateUrl: './predictor.component.html',
})
export class PredictorComponent {
  selectedFile: File | null = null;
  outputImage: string | null = null;
  porcentajes: { [key: string]: { pixeles: number, porcentaje: number } } | null = null;
  loading: boolean = false;
  error: string = '';

  constructor(private modelService: ModelService) {}

  onFileChange(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onSubmit(): void {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('image', this.selectedFile);

    this.loading = true;
    this.error = '';
    this.outputImage = null;
    this.porcentajes = null;

    this.modelService.predict(formData).subscribe({
      next: (res) => {
        this.loading = false;
        this.outputImage = `data:image/png;base64,${res.mascara_imagen}`;
        this.porcentajes = res.porcentajes || null;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Error al predecir la imagen.';
        console.error(err);
      }
    });
  }
}
