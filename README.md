# MarderLinuxOS

MarderLinuxOS is the desktop edition of MarderLinux, an independent Linux distribution. It is not based on Debian, Arch or any other distribution.

![The start menu of KDE Plasma in MarderLinuxOS](images/desktop.jpg)

> **Status: early development.** KDE Plasma runs in virtual machines and on the first real computers. The first [packages](https://github.com/MarderLinux/packages) are online, an installation image is not public yet.

## What you get

| | |
|---|---|
| Internet | Firefox |
| Files | Dolphin, Ark for archives, Gwenview for pictures, Okular for documents |
| Text and code | Kate, Konsole |
| Video and sound | mpv, PipeWire |
| Printing | CUPS with a page in System Settings |
| More programs | Discover with Flathub, `emperor` for packages of the system |

## KDE Plasma

KDE Plasma is the full desktop: file manager, terminal, Firefox, system settings, printing, and the app store Discover with programs from Flathub.

| | |
|---|---|
| ![The light design with the file manager](images/light.jpg) | ![The terminal with fastfetch](images/terminal.jpg) |
| ![The system settings](images/settings.jpg) | ![The lock screen](images/lock.jpg) |

Twenty-one pictures of martens are included as backgrounds, and there is a dark and a light design.

Install it on MarderLinux with `sudo emperor install marder-plasma`. The [handbook](docs/desktop.md) describes how to use it, and [Programs](https://github.com/MarderLinux/MarderLinuxServer/blob/main/docs/programs/README.md) has short pages for single programs.

For old computers and tablets there is a desktop that needs much less memory: [MarderLinuxLight](https://github.com/MarderLinux/MarderLinuxLight).

## Where things are

| Place | What is in it |
|---|---|
| [recipes](recipes) | How the packages with windows, graphics and sound are built |
| [desktop](desktop) | Designs, login window and pictures of MarderLinuxOS |
| [docs](docs/desktop.md) | The handbook |
| [MarderLinuxServer](https://github.com/MarderLinux/MarderLinuxServer) | The base system, the installer and the server edition |
| [MarderLinuxLight](https://github.com/MarderLinux/MarderLinuxLight) | The light desktop |
| [emperor](https://github.com/MarderLinux/emperor) | The package manager |
| [packages](https://github.com/MarderLinux/packages) | The finished packages |

## Building

The recipes here need the ones of the base system. `bootstrap/collect.sh` in MarderLinuxServer puts the three repositories together. Clone them next to each other:

```sh
git clone https://github.com/MarderLinux/MarderLinuxServer
git clone https://github.com/MarderLinux/MarderLinuxDesktop
git clone https://github.com/MarderLinux/MarderLinuxLight
sh MarderLinuxServer/bootstrap/collect.sh marderlinux
```

[Writing recipes](https://github.com/MarderLinux/MarderLinuxServer/blob/main/docs/recipes.md) explains how a package is made.

## License

MIT, see [LICENSE](LICENSE). The programs in the packages have their own licenses.
