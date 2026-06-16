import { AfterViewInit, ChangeDetectionStrategy, Component, EnvironmentInjector, inject, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { sidebarSelectedModule } from '@mfe-workspace/lib-state';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-body',
  standalone: true,
  imports: [RouterOutlet, ],
  template: `<router-outlet></router-outlet>`,
  styleUrl: './body.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Body{
  @ViewChild('bodyHost', { read: ViewContainerRef }) bodyHost!: ViewContainerRef;
  @ViewChild('bodyHost1', { read: ViewContainerRef }) bodyHost1!: ViewContainerRef;

  private readonly env = inject(EnvironmentInjector);
  cardItems = [
    {
      title: 'Gestión de canales',
      description: 'Creá, visualizá y modificá los canales, sus niveles y opciones.',
      icon: 'icons/hub.svg',
      link: 'mfe_origination/channel',
      active: true,
    },
    {
      title: 'Administración de usuarios',
      description: 'Asigná los canales y PDV a los usuarios.',
      icon: 'icons/profile-user-menu.svg',
      link: 'mfe_origination/user',
      active: false,
    },
    {
      title: 'Gestión de formularios',
      description: 'Creá, visualizá y modificá.',
      icon: 'icons/configuration-countable.svg',
      link: 'mfe_origination/form',
      active: false,
    },
    {
      title: 'Edición masiva',
      description: 'Editá los campos parametrizables del formulario de originación.',
      icon: 'icons/edit.svg',
      link: 'mfe_origination/massive_edit',
      active: false,
    }
  ];

     /*
  async ngAfterViewInit() {
 setUser({ id: 'host', name: 'Ñao' });
    inc();

   Cargar MFE1

    this.bodyHost.createComponent(component, { environmentInjector: this.env });

    // Cargar mfe-user solo si existe y expone './Component'
    try {
        const remoteUser = await loadRemoteModule('mfe-user', './UserAdministration');
        console.log('Remote mfe-user module cargado:', Object.keys(remoteUser || {}));
        const userCmp = remoteUser?.UserAdministration as Type<unknown> | undefined; // usar App
        if (userCmp && (userCmp as any).ɵcmp) {
            this.bodyHost1.createComponent(userCmp, { environmentInjector: this.env });
        } else {
            console.warn('mfe-user ./Component no es un componente o no existe:', Object.keys(remoteUser || {}));
        }
    } catch (e) {
        console.warn('mfe-user no disponible:', e);
    }

  }
*/

  onCardClick(card: any) {
    console.log(`Card clicked aquii:`, card);
    sidebarSelectedModule.set({
      id: 0,
      appId: 100,
      parentId: null,
      codeMenu: 'DYNAMIC',
      isFinal: 1,
      isLink: 1,
      label: card.title,
      description: card.description,
      order: 1,
      section: 0,
      url: card.link,
      urlLink: null,
      iconCodeMenu: card.icon,
      optionName: null,
      type: 0,
      statusId: 1,
    });
  }

}
