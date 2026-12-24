# MarderLinuxOS

MarderLinuxOS is the desktop edition of MarderLinux, an independent Linux distribution. It is not based on Debian, Arch or any other distribution.

![The start menu of KDE Plasma in MarderLinuxOS](images/desktop.jpg)

> **Status: early development.** KDE Plasma runs in virtual machines and has not been tried on a real computer yet. The small desktop has been installed and started on a first real computer, an HP t630. The first [packages](https://github.com/MarderLinux/packages) are online, an installation image is not public yet.

## What you get

| | |
|---|---|
| Internet | Firefox |
| Files | Dolphin, Ark for archives, Gwenview for pictures, Okular for documents |
| Text and code | Kate, Konsole |
| Video and sound | mpv, PipeWire |
| Printing | CUPS with a page in System Settings |
| More programs | Discover with Flathub, `emperor` for packages of the system |

## Two desktops

**KDE Plasma** is the full desktop: file manager, terminal, Firefox, system settings, printing, and the app store Discover with programs from Flathub.

| | |
|---|---|
| ![The light design with the file manager](images/light.jpg) | ![The terminal with fastfetch](images/terminal.jpg) |
| ![The system settings](images/settings.jpg) | ![The lock screen](images/lock.jpg) |

**The small desktop** (labwc) is for old computers. With an open terminal it needs about 260 MB of memory.

![The small desktop with fastfetch](images/small-desktop.jpg)

Ten pictures of martens are included as backgrounds, and there is a dark and a light design.

The [handbook](https://github.com/MarderLinux/MarderLinuxServer/blob/main/docs/desktop.md) describes how to use both, and [Programs](https://github.com/MarderLinux/MarderLinuxServer/blob/main/docs/programs/README.md) has short pages for single programs.

MarderLinux was called MothLinuxServer and Moth OS until December 2026.

## Where things are

| Repository | What is in it |
|---|---|
| MarderLinuxDesktop | This page. The files of the desktop edition will move here. |
| [MarderLinuxServer](https://github.com/MarderLinux/MarderLinuxServer) | The server edition, and for now the base system, the installer and the desktop (branch `desktop`) |
| [emperor](https://github.com/MarderLinux/emperor) | The package manager of both editions |
| [packages](https://github.com/MarderLinux/packages) | The finished packages |

## License

MIT, see [LICENSE](LICENSE). The programs in the packages have their own licenses.
