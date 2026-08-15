import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';

// Importación de componentes
import { Header } from './components/header/header';
import { Body } from './components/body/body';
import { Nosotros } from './components/nosotros/nosotros';
import { Servicios } from './components/servicios/servicios';
import { ProductoLista } from './components/producto-lista/producto-lista';
import { Contacto } from './components/contacto/contacto';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [
    App,
    Header,
    Body,
    Nosotros,
    Servicios,
    ProductoLista,
    Contacto,
    Footer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }