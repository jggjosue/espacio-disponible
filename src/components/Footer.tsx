import Link from 'next/link';
import { Logo } from './Logo';
import { Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { icon: Twitter, href: '#', 'aria-label': 'Twitter profile' },
    { icon: Github, href: '#', 'aria-label': 'GitHub profile' },
    { icon: Linkedin, href: '#', 'aria-label': 'LinkedIn profile' },
  ];
  const footerLinks = [
    { title: 'Company', links: ['About Us', 'Careers', 'Press'] },
    { title: 'Support', links: ['Contact Us', 'FAQ', 'Help Center'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service'] },
  ];

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
              <span className="font-headline text-xl font-bold">Espacio Disponible</span>
            </Link>
            <p className="text-muted-foreground">
              Your local solution for storage.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Link key={index} href={social.href} aria-label={social['aria-label']}>
                  <social.icon className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
                </Link>
              ))}
            </div>
          </div>
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-headline font-semibold">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Espacio Disponible. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
