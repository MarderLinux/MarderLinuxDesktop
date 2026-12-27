# Using KDE Plasma in MarderLinuxOS

KDE Plasma (package `marder-plasma`, `desktop` in the installer) is the full desktop. It starts with a login window, and all settings are in System Settings. With an open terminal it uses about 750 MB of memory.

For old computers and tablets there is the light desktop, see [MarderLinuxLight](https://github.com/MarderLinux/MarderLinuxLight).

## First steps in Plasma

- The marten at the bottom left opens the start menu. Type there to search for programs, files and settings.
- The dark design is active at first. System Settings under Colors & Themes also has **Marder Light**.
- Right-click the desktop and choose Desktop and Wallpaper to change the picture. Twenty-one pictures of martens are included.
- On a touchscreen, tap a text field and a keyboard appears, also in the login window. Hold a key for its second character. System Settings under Keyboard, On-Screen Keyboard, has the languages.
- A tablet with a sensor for its position turns the picture when you turn it. The setting is under Display & Monitor.
- The clock and the symbols for network, sound and brightness are at the bottom right.

Useful keys:

| Key | Action |
| --- | --- |
| Super | Start menu |
| Super + E | File manager |
| Super + L | Lock the screen |
| Super + arrow keys | Window on one half of the screen |
| Alt + Tab | Switch between windows |
| Print | Picture of the screen |

All keys are in System Settings under Keyboard, and you can change them there.

## More programs

Plasma contains the app store **Discover**. It installs programs from [Flathub](https://flathub.org), for example Steam, Discord, Spotify or LibreOffice. In a terminal the same works with:

```sh
flatpak search steam
flatpak install flathub com.valvesoftware.Steam
flatpak update
```

These programs come from Flathub. Each one runs in a sandbox. What it may use is in System Settings under Application Permissions.

Programs for the terminal come from our own packages. [Programs](https://github.com/MarderLinux/MarderLinuxServer/blob/main/docs/programs/README.md) has a short page for each of them.

Discover does not update the system itself, that is still `sudo emperor upgrade`.

## Minecraft, OBS and Discord

These programs come from Flathub too. Search for them in Discover, or install them all in a terminal:

```sh
flatpak install flathub org.prismlauncher.PrismLauncher gg.norisk.NoRiskClientLauncherV3
flatpak install flathub com.obsproject.Studio com.discordapp.Discord
```

| Program | For |
| --- | --- |
| Prism Launcher | Minecraft Java Edition, with or without mods. It downloads the right Java by itself. |
| NoRisk Client | Minecraft with the mods of NoRisk |
| OBS Studio | Recording and streaming. Choose **Screen Capture (PipeWire)** as the source, then Plasma asks what OBS may see. |
| Discord | Voice, chat and screen sharing |

Both launchers need a Microsoft account that owns Minecraft. Together, the four programs and their libraries use about 6 GB.

The programs start in a new installation, and OBS records. Playing itself depends on the graphics card: AMD and Intel work with the drivers that are included. For NVIDIA there is only the free driver nouveau so far, which is much slower with many cards.

Playing works on real hardware: Minecraft 26.3, 1.21.11 and 1.21.5 use the graphics chip of a computer from 2014 (Intel HD 4400).

If a game is slow, press F3 in Minecraft and look for the name of your graphics card. `llvmpipe` means that the processor draws everything. Then update the system (`sudo emperor update`, `sudo emperor upgrade`) and restart. On an old computer it also helps to set the render distance to 8, to turn off shaders and to minimize the launcher while you play.

If Minecraft closes shortly after you join one certain server, the resource pack of that server may contain effects that the driver cannot handle. This happens with Intel graphics from about 2013 to 2015. Try an older version of Minecraft that the server also accepts. For example, HugoSMP brings such effects for Minecraft 1.21.6 and newer, and 1.21.5 works there without them.

The launchers need X11, which Plasma supports.

## Windows programs

Wine runs many Windows programs and games, with 64 and with 32 bits:

```sh
sudo emperor install wine
wine setup.exe
```

The first start takes about half a minute, because Wine sets up its own drive C in `~/.wine`. Programs that you install this way appear in the menu.

`winecfg` opens the settings, `wine uninstaller` removes programs. If nothing works any more, delete the directory `~/.wine`. That removes all Windows programs and their files.

Do not start Wine with `sudo`. A Windows program can read and change your own files, so only start programs that you trust.

Not every program works. The [Wine database](https://appdb.winehq.org) shows what others have tried. For games from Steam, use Steam from Flathub, it brings its own version of Wine.

## Java

Java comes from our own packages. For most programs, the newest one is right:

```sh
sudo emperor install openjdk25
java -version
```

Some programs and older versions of Minecraft need an older Java. All of them can be installed at the same time:

| Package | Java | Directory |
| --- | --- | --- |
| `openjdk25` | 25, this is the one behind the command `java` | `/usr/lib/jvm/java-25` |
| `openjdk21` | 21 | `/usr/lib/jvm/java-21` |
| `openjdk17` | 17 | `/usr/lib/jvm/java-17` |
| `openjdk8` | 8 | `/usr/lib/jvm/java-8` |

To start a program with an older one, write its path:

```sh
/usr/lib/jvm/java-8/bin/java -jar program.jar
```

## Our own browser, an experiment

`marder-engine` is a browser with an engine of its own. It does not contain Firefox or Chromium.

```sh
sudo emperor install marder-engine
marder-engine
```

It shows simple pages with text, pictures, colours and links. There is no JavaScript yet, so most large websites do not work. Do not enter passwords in it. For every day, use Firefox.

| Keys | |
| --- | --- |
| Ctrl+L | Type an address |
| Ctrl+T | New tab |
| Alt+Left, Alt+Right | Back and forward |

## Seeing the desktop from another computer

You have to be logged in on the desktop already, and SSH must be on (`sudo systemctl enable --now sshd`). The picture only goes through SSH. Nothing else can connect to it from the network.

On the other computer, type this with your user name and the address:

```sh
ssh -t -L 3390:127.0.0.1:3390 USER@ADDRESS marder-view
```

It shows a password that is only valid until you end it. Leave it open and connect a program for remote desktops (RDP) to `127.0.0.1:3390`. Log in with your user name and that password. On Linux, for example:

```sh
xfreerdp3 /v:127.0.0.1:3390 /u:USER
```

On Windows, start the program that is already there with `mstsc /v:127.0.0.1:3390 /prompt`. A warning about the certificate is normal, because it is made new every time.

System Settings also has a page called Remote Desktop. It opens the desktop without SSH and is off. The firewall blocks it until you open its port.

You can use mouse and keyboard, and Ctrl+C in the SSH window ends it.

## Printing

Open System Settings and then Printers.

Most printers since about 2012 work without a driver. Connect the printer to the same network or with a USB cable, then look for it:

```sh
lpinfo -v
```

Printers in the network appear by themselves in the print window of programs. To set one up in the terminal, use the address that `lpinfo` has shown:

```sh
sudo lpadmin -p office -E -v ipp://printer.local/ipp/print -m everywhere
sudo lpadmin -d office
lp letter.pdf
```

`lpstat -t` shows printers and waiting pages, `cancel -a` deletes the waiting pages.
