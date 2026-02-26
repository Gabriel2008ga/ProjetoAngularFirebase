import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

projeto: any = [
  { descricao: "tomar banho", local: "casa", hora_inicio: "19:00", hora_termino: "22:50", status: "em espera" },
  { descricao: "tomar agua ", local: "escola", hora_inicio: "18:00", hora_termino: "12:50", status: "em progresso" },
  { descricao: "tomar suco", local: "lanchonete", hora_inicio: "15:00", hora_termino: "14:34", status: "finalizado" },
  { descricao: "come", local: "padaria", hora_inicio: "12:00", hora_termino: "11:43", status: "adiado" },
];


}
