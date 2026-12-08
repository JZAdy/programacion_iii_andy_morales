class MaquinaGuerra{
    private energia: number;
    private capacidadMaxima: number;
    constructor(
        energia: number,
        capacidadMaxima: number
    ){
        if(!Number.isFinite(capacidadMaxima) || 
        capacidadMaxima <= 0 ||
        !Number.isFinite(energia) ||
        energia > capacidadMaxima
        ){
            throw new Error('Configuracion energetica invalida');
        }
        this.energia = energia;
        this.capacidadMaxima = capacidadMaxima;
    }

    obtenerEnergia(): number {
        return this.energia;
    }
    
    recargarEnergia(cantidad: number): void {
        if(this.energia + cantidad > this.capacidadMaxima){
            throw new Error('Capacidad maxima excedida');
        }
        this.energia += cantidad;
    }

    consumirEnergia(cantidad: number): void {
        if(cantidad > this.energia){
            throw new Error('Energia insuficiente');
        }
        this.energia -= cantidad;
    }
}
