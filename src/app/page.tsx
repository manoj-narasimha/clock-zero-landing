import Image from 'next/image';
import { Twitter, Instagram, Facebook, Mail } from 'lucide-react';
import EggAnimation from '../public/egg-animation.gif';
import Logo from '../public/clock0-logo.svg';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background text-foreground">
      <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary/10" />
      <div className="absolute -bottom-52 -right-32 h-96 w-96 rounded-full bg-accent/10" />
      
      <main className="container z-10 mx-auto flex flex-col items-center gap-12 px-4 py-16 md:flex-row md:justify-between md:gap-16 md:py-24">
        <div className="flex max-w-lg flex-col items-start text-left md:w-1/2">
        <Image
                  src={Logo}
                  alt="A stylish modern clock"
                  width={200}
                  height={200}
                  priority
                  className="rounded-full"
                  data-ai-hint="modern clock"
                />
          
          <h2 className="mt-6 font-headline text-6xl font-black leading-tight text-foreground md:text-8xl">
            Coming
            <br />
            Soon
          </h2>
          
          <p className="mt-6 font-body text-lg text-muted-foreground">
            We're working hard to bring you something amazing. Stay tuned for the grand unveiling of our new website, featuring innovative timepieces and a seamless shopping experience.
          </p>
          
          <div className="mt-8 flex items-center space-x-3">
            <Mail className="h-5 w-5 text-primary" />
            <a href="mailto:sales.ts@clock-zero.com" className="font-body text-base text-primary transition-colors hover:text-primary/80">
              sales.ts@clock-zero.com
            </a>
          </div>

          <div className="mt-10 flex space-x-6">
            <a href="#" aria-label="Twitter" className="text-muted-foreground transition-colors hover:text-primary">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Instagram" className="text-muted-foreground transition-colors hover:text-primary">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Facebook" className="text-muted-foreground transition-colors hover:text-primary">
              <Facebook className="h-6 w-6" />
            </a>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 md:pl-12">
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
             <div className="aspect-square rounded-full bg-gradient-to-br from-primary/20 via-accent/20 to-transparent p-2 shadow-2xl">
                <Image
                  src={EggAnimation}
                  alt="A stylish modern clock"
                  width={600}
                  height={600}
                  priority
                  className="rounded-full"
                  data-ai-hint="modern clock"
                />
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
