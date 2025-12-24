import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AvatarOption {
  value: string;
  label: string;
  icon?: string;
  category?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  // ============ CONFIGURAÇÃO DA API ============
  readonly API_VERSION = '9.x';
  readonly API_BASE_URL = `https://api.dicebear.com/${this.API_VERSION}/open-peeps`;
  
  // ============ TODOS OS PARÂMETROS DA API ============
  
  // 1. seed (obrigatório)
  seed: string = 'avatar'; // FEITO
  
  // 2. size (1-2048)
  size: number = 200; // FEITO
  
  // 3. backgroundColor (hex sem #)
  backgroundColor: string = '#b6e3f4'; // FEITO
  
  // 4. radius (0-50)
  radius: number = 0; // FEITO
  
  // 5. rotate (0-360)
  rotate: number = 0; // FEITO
  
  // 6. scale (10-200)
  scale: number = 100; // FEITO
  
  // 7. flip (boolean)
  flip: boolean = false; // FEITO
  
  // 8. backgroundType
  backgroundType: string = 'solid'; // FEITO
  
  // 9. backgroundRotation (0-360)
  backgroundRotation: number = 0; // FEITO
  
  // 10. skinColor
  skinColor: string = '#ffdb99'; // FEITO
  
  // 11. clothingColor
  clothingColor: string = '#4a5fa8'; // FEITO
  
  // 12. face
  face: string = 'calm';  // FEITO
  
  // 13. accessories
  accessories: string = 'none'; // FEITO 
  
  // 14. head
  head: string = 'short1'; // FEITO
  
  // 15. facialHair
  facialHair: string = 'none'; // FEITO
    
  // NULL. hairColor
  // hairColor: string = '#2c1b18';   NÃO EXISTE
  
  // NULL. clothing
  // clothing: string = 'shirt';  NÃO EXISTE
    
  
  // ============ OPÇÕES COMPLETAS (da documentação) ============
  
  // backgroundType
  backgroundTypeOptions: AvatarOption[] = [
    { value: 'solid', label: 'Sólido' },
    { value: 'gradientLinear', label: 'Gradiente Linear' }
  ];
  
  // face (COMPLETO da documentação)
  faceOptions = [
    { value: 'angryWithFang', label: 'Bravo com Presa', icon: '😠' },
    { value: 'awe', label: 'Admiração', icon: '😲' },
    { value: 'blank', label: 'Em Branco', icon: '😐' },
    { value: 'calm', label: 'Calmo', icon: '😌' },
    { value: 'cheeky', label: 'Safado', icon: '😏' },
    { value: 'concerned', label: 'Preocupado', icon: '😟' },
    { value: 'concernedFear', label: 'Preocupado com Medo', icon: '😨' },
    { value: 'contempt', label: 'Desprezo', icon: '😒' },
    { value: 'cute', label: 'Fofo', icon: '🥰' },
    { value: 'cyclops', label: 'Ciclope', icon: '👁️' },
    { value: 'driven', label: 'Determinado', icon: '💪' },
    { value: 'eatingHappy', label: 'Comendo Feliz', icon: '😋' },
    { value: 'explaining', label: 'Explicando', icon: '🗣️' },
    { value: 'eyesClosed', label: 'Olhos Fechados', icon: '😌' },
    { value: 'fear', label: 'Medo', icon: '😰' },
    { value: 'hectic', label: 'Hectico', icon: '😅' },
    { value: 'lovingGrin1', label: 'Sorriso Amoroso 1', icon: '😊' },
    { value: 'lovingGrin2', label: 'Sorriso Amoroso 2', icon: '😍' },
    { value: 'monster', label: 'Monstro', icon: '👹' },
    { value: 'old', label: 'Velho', icon: '🧓' },
    { value: 'rage', label: 'Raiva', icon: '😡' },
    { value: 'serious', label: 'Sério', icon: '😠' },
    { value: 'smile', label: 'Sorriso', icon: '🙂' },
    { value: 'smileBig', label: 'Sorriso Grande', icon: '😄' },
    { value: 'smileLOL', label: 'Rindo Alto', icon: '😂' },
    { value: 'smileTeethGap', label: 'Sorriso com Espaço', icon: '😁' },
    { value: 'solemn', label: 'Solenne', icon: '😔' },
    { value: 'suspicious', label: 'Suspeito', icon: '🤨' },
    { value: 'tired', label: 'Cansado', icon: '😴' },
    { value: 'veryAngry', label: 'Muito Bravo', icon: '🤬' }
  ];
  
  // accessories (COMPLETO da documentação)
  accessoriesOptions: AvatarOption[] = [
    { value: 'none', label: 'Nenhum', icon: '❌' },
    { value: 'eyepatch', label: 'Tapa-Olho', icon: '' },
    { value: 'glasses', label: 'Óculos', icon: '🤓' },
    { value: 'glasses2', label: 'Óculos Redondo', icon: '🤓' },
    { value: 'glasses3', label: 'Óculos Preto', icon: '🤓' },
    { value: 'glasses4', label: 'Óculos Branco', icon: '🤓' },
    { value: 'glasses5', label: 'Redondo Preto', icon: '🤓' },
    { value: 'sunglasses', label: 'Óculos escuros', icon: '🕶️' },
    { value: 'sunglasses2', label: 'Óculos escuros 2', icon: '🕶️' }
  ];
  
  // head (COMPLETO da documentação)
  headOptions = [
    { value: 'afro', label: 'Afro', icon: '🦱' },
    { value: 'bangs', label: 'Franja', icon: '👧' },
    { value: 'bangs2', label: 'Franja 2', icon: '💇‍♀️' },
    { value: 'bantuKnots', label: 'Nós Bantu', icon: '👩‍🦱' },
    { value: 'bear', label: 'Urso', icon: '🧸' },
    { value: 'bun', label: 'Coque', icon: '👱‍♀️' },
    { value: 'bun2', label: 'Coque 2', icon: '💁‍♀️' },
    { value: 'buns', label: 'Coques', icon: '👩‍🦰' },
    { value: 'cornrows', label: 'Tranças', icon: '👩‍🦳' },
    { value: 'cornrows2', label: 'Tranças 2', icon: '🧑‍🦱' },
    { value: 'dreads1', label: 'Dreadlocks 1', icon: '🧑‍🦱' },
    { value: 'dreads2', label: 'Dreadlocks 2', icon: '👨‍🦱' },
    { value: 'flatTop', label: 'Topo Reto', icon: '💇‍♂️' },
    { value: 'flatTopLong', label: 'Topo Reto Longo', icon: '👨‍🦲' },
    { value: 'grayBun', label: 'Coque Grisalho', icon: '👵' },
    { value: 'grayMedium', label: 'Médio Grisalho', icon: '👴' },
    { value: 'grayShort', label: 'Curto Grisalho', icon: '👨‍🦳' },
    { value: 'hatBeanie', label: 'Gorro', icon: '🧢' },
    { value: 'hatHip', label: 'Chapéu Hip', icon: '🎩' },
    { value: 'hijab', label: 'Hijab', icon: '🧕' },
    { value: 'long', label: 'Longo', icon: '👩' },
    { value: 'longAfro', label: 'Afro Longo', icon: '👩‍🦱' },
    { value: 'longBangs', label: 'Franja Longa', icon: '💁‍♀️' },
    { value: 'longCurly', label: 'Longo Cacheado', icon: '👩‍🦱' },
    { value: 'medium1', label: 'Médio 1', icon: '👨' },
    { value: 'medium2', label: 'Médio 2', icon: '👱‍♂️' },
    { value: 'medium3', label: 'Médio 3', icon: '👱‍♀️' },
    { value: 'mediumBangs', label: 'Franja Média', icon: '👧' },
    { value: 'mediumBangs2', label: 'Franja Média 2', icon: '💇' },
    { value: 'mediumBangs3', label: 'Franja Média 3', icon: '👱‍♀️' },
    { value: 'mediumStraight', label: 'Médio Liso', icon: '👨' },
    { value: 'mohawk', label: 'Moicano', icon: '💇‍♂️' },
    { value: 'mohawk2', label: 'Moicano 2', icon: '🤘' },
    { value: 'noHair1', label: 'Careca 1', icon: '👨‍🦲' },
    { value: 'noHair2', label: 'Careca 2', icon: '👴' },
    { value: 'noHair3', label: 'Careca 3', icon: '🧑‍🦲' },
    { value: 'pomp', label: 'Pompadour', icon: '💈' },
    { value: 'shaved1', label: 'Raspado 1', icon: '👨‍🦲' },
    { value: 'shaved2', label: 'Raspado 2', icon: '🧑‍🦲' },
    { value: 'shaved3', label: 'Raspado 3', icon: '👩‍🦲' },
    { value: 'short1', label: 'Curto 1', icon: '👦' },
    { value: 'short2', label: 'Curto 2', icon: '👨' },
    { value: 'short3', label: 'Curto 3', icon: '💁‍♂️' },
    { value: 'short4', label: 'Curto 4', icon: '🧑' },
    { value: 'short5', label: 'Curto 5', icon: '👦' },
    { value: 'turban', label: 'Turbante', icon: '👳‍♂️' },
    { value: 'twists', label: 'Torções', icon: '👩‍🦱' },
    { value: 'twists2', label: 'Torções 2', icon: '🧑‍🦱' }
  ];
  
  // facialHair (COMPLETO da documentação)
  facialHairOptions = [
    { value: 'none', label: 'Nenhum', icon: '👶' },
    { value: 'chin', label: 'Queixo', icon: '🧔' },
    { value: 'full', label: 'Completa', icon: '🧔‍♂️' },
    { value: 'full2', label: 'Completa 2', icon: '🧔' },
    { value: 'full3', label: 'Completa 3', icon: '🧔‍♂️' },
    { value: 'full4', label: 'Completa 4', icon: '🧔' },
    { value: 'goatee1', label: 'Cavanhaque 1', icon: '👨' },
    { value: 'goatee2', label: 'Cavanhaque 2', icon: '🧔‍♂️' },
    { value: 'moustache1', label: 'Bigode 1', icon: '🤏' },
    { value: 'moustache2', label: 'Bigode 2', icon: '👨' },
    { value: 'moustache3', label: 'Bigode 3', icon: '🧔' },
    { value: 'moustache4', label: 'Bigode 4', icon: '🤏' },
    { value: 'moustache5', label: 'Bigode 5', icon: '👨' },
    { value: 'moustache6', label: 'Bigode 6', icon: '🧔' },
    { value: 'moustache7', label: 'Bigode 7', icon: '🤏' },
    { value: 'moustache8', label: 'Bigode 8', icon: '👨' },
    { value: 'moustache9', label: 'Bigode 9', icon: '🧔' }
  ];
  
  // clothing (COMPLETO da documentação)
  clothingOptions: AvatarOption[] = [
    { value: 'blazer', label: 'Blazer', icon: '👔' },
    { value: 'blazerShirt', label: 'Blazer e Camisa', icon: '👨‍💼' },
    { value: 'collar', label: 'Gola', icon: '👕' },
    { value: 'collarSweater', label: 'Gola e Suéter', icon: '🧥' },
    { value: 'graphicShirt', label: 'Camiseta Estampada', icon: '🎨' },
    { value: 'hoodie', label: 'Moletom', icon: '🧥' },
    { value: 'overall', label: 'Macacão', icon: '👖' },
    { value: 'shirt', label: 'Camiseta', icon: '👕' },
    { value: 'shirtCrewNeck', label: 'Camiseta Gola Redonda', icon: '👚' },
    { value: 'shirtScoopNeck', label: 'Camiseta Gola Barca', icon: '👕' },
    { value: 'shirtVNeck', label: 'Camiseta Gola V', icon: '👕' }
  ];
  
  // accessory (COMPLETO da documentação)
  accessoryOptions: AvatarOption[] = [
    { value: 'none', label: 'Nenhum', icon: '❌' },
    { value: 'eyepatch', label: 'Tapa-olho', icon: '🏴‍☠️' },
    { value: 'glasses', label: 'Óculos', icon: '👓' },
    { value: 'glasses2', label: 'Óculos 2', icon: '🤓' },
    { value: 'glasses3', label: 'Óculos 3', icon: '👓' },
    { value: 'glasses4', label: 'Óculos 4', icon: '🕶️' },
    { value: 'glasses5', label: 'Óculos 5', icon: '👓' },
    { value: 'sunglasses', label: 'Óculos escuros', icon: '🕶️' },
    { value: 'sunglasses2', label: 'Óculos escuros 2', icon: '😎' }
  ];
  
  // graphic (COMPLETO da documentação)
  graphicOptions: AvatarOption[] = [
    { value: 'none', label: 'Nenhum', icon: '❌' },
    { value: 'bat', label: 'Morcego', icon: '🦇' },
    { value: 'bear', label: 'Urso', icon: '🧸' },
    { value: 'cumbia', label: 'Cumbia', icon: '🎵' },
    { value: 'deer', label: 'Cervo', icon: '🦌' },
    { value: 'diamond', label: 'Diamante', icon: '💎' },
    { value: 'hola', label: 'Hola', icon: '👋' },
    { value: 'pizza', label: 'Pizza', icon: '🍕' },
    { value: 'resist', label: 'Resistir', icon: '✊' },
    { value: 'skull', label: 'Caveira', icon: '💀' },
    { value: 'skullOutline', label: 'Caveira Contorno', icon: '☠️' }
  ];
  
  // hat (COMPLETO da documentação)
  hatOptions: AvatarOption[] = [
    { value: 'none', label: 'Nenhum', icon: '❌' },
    { value: 'beanie', label: 'Gorro', icon: '🧢' },
    { value: 'turban', label: 'Turbante', icon: '👳‍♂️' },
    { value: 'flatCap', label: 'Boné Plano', icon: '🧢' }
  ];
  
  // pet (COMPLETO da documentação)
  petOptions: AvatarOption[] = [
    { value: 'none', label: 'Nenhum', icon: '❌' },
    { value: 'cat', label: 'Gato', icon: '🐱' },
    { value: 'dog', label: 'Cachorro', icon: '🐶' }
  ];
  
  // body (COMPLETO da documentação)
  bodyOptions: AvatarOption[] = [
    { value: 'default', label: 'Padrão', icon: '👤' },
    { value: 'chest', label: 'Peito', icon: '💪' },
    { value: 'breasts', label: 'Seios', icon: '👩' }
  ];
  
  // ============ ESTADO DA APLICAÇÃO ============
  avatarUrl: string = '';
  isLoading: boolean = false;
  showAdvanced: boolean = false;
  cacheBuster: number = Date.now();
  
  constructor(private cdr: ChangeDetectorRef) {}
  
  ngOnInit(): void {
    this.generateAvatar();
  }
  
  // ============ GERAR AVATAR ============
  generateAvatar(): void {
    const params = new URLSearchParams();
    
    // Parâmetros básicos
    params.set('seed', this.seed);
    params.set('size', this.size.toString());
    params.set('backgroundColor', this.backgroundColor.replace('#', ''));
    params.set('skinColor', this.skinColor.replace('#', ''));
    params.set('clothingColor', this.clothingColor.replace('#', ''));
    params.set('flip', this.flip.toString())
    
    // Fundo
    params.set('backgroundType', this.backgroundType);
    params.set('backgroundRotation', this.backgroundRotation.toString());
    
    // Expressão facial (APENAS face)
    params.set('face', this.face); // ← Único parâmetro para rosto

    // Acessórios
    if ( this.accessories !== 'none') {
      params.set('accessories', this.accessories)
      params.set('accessoriesProbability', '100')
    }
    
    
    // Cabelo e barba
    params.set('head', this.head);
    if (this.facialHair !== 'none') {
      params.set('facialHair', this.facialHair);
      params.set('facialHairProbability', '100')
    }
        
    // Cache buster
    params.set('_cb', Date.now().toString());
    
    this.avatarUrl = `https://api.dicebear.com/9.x/open-peeps/svg?${params.toString()}`;
  }
  
  randomize(): void {
    // Semente aleatória
    const seeds = ['Alex', 'Maria', 'João', 'Ana', 'Carlos', 'Luiza', 'Pedro', 'Fernanda'];
    this.seed = seeds[Math.floor(Math.random() * seeds.length)];
    
    // Cores aleatórias
    const colors = ['#b6e3f4', '#ffd5dc', '#c0aede', '#d1d4f9', '#ffdfbf'];
    this.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    this.skinColor = this.randomSkinColor();
    this.clothingColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Características aleatórias
    this.face = this.randomFromArray(this.faceOptions).value;
    this.accessories = Math.random() > 0.7 ? this.randomFromArray(this.accessoriesOptions.filter(g => g.value !== 'none')).value : 'none';
    this.head = this.randomFromArray(this.headOptions).value;
    this.facialHair = Math.random() > 0.8 ? this.randomFromArray(this.facialHairOptions.filter(f => f.value !== 'none')).value : 'none';
    
    this.generateAvatar();
  }
  
  private randomFromArray<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }
  
  private randomSkinColor(): string {
    const skins = ['#ffdb99', '#d08b5b', '#f1c27d', '#e0ac69', '#c68642', '#8d5524'];
    return skins[Math.floor(Math.random() * skins.length)];
  }
  
  
  reset(): void {
    this.seed = 'avatar';
    this.size = 200;
    this.backgroundColor = '#b6e3f4';
    this.radius = 0;
    this.rotate = 0;
    this.scale = 100;
    this.flip = false;
    this.backgroundType = 'solid';
    this.backgroundRotation = 0;
    this.skinColor = '#ffdb99';
    this.clothingColor = '#4a5fa8';
    this.face = 'calm';
    this.accessories = 'none';
    this.head = 'short1';
    this.facialHair = 'none';
    this.generateAvatar();
  }
  
  download(): void {
    const link = document.createElement('a');
    link.href = this.avatarUrl;
    link.download = `openpeeps-${this.seed}-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  
  async copyUrl(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.avatarUrl);
      alert('URL copiada para a área de transferência!');
    } catch (error) {
      console.error('Erro ao copiar:', error);
    }
  }
  
  toggleAdvanced(): void {
    this.showAdvanced = !this.showAdvanced;
  }
  
  onParamChange(): void {
    this.generateAvatar();
  }
}
