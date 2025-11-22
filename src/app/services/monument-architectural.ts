export interface MonumentArchitectural {
    id:string;
    nom:string ; 
    region: string;
    localisation:string ;
    style: string; 
    photo : string ;
    ouvert: boolean;
    dateConstruction : Date ;
    prixVisite : number ;
    description: string;
    commentaires: Commentaire[];

}
export interface Commentaire {
    nom:string;
    message:string;
    date: Date;
    note?: number;
   }
   
