'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleGenerateVisualization, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Wand2, AlertTriangle } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Visualization
        </>
      )}
    </Button>
  );
}

export default function AiAgentVisualizer() {
  const initialState: FormState = {};
  const [state, formAction] = useFormState(handleGenerateVisualization, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <section id="visualizer" className="py-20 md:py-32">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            See Your Strategies in Action
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Describe a DeFi or gaming strategy below, and our AI will generate a real-time visualization of a financial agent executing it.
          </p>
        </div>
        
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bot className="mr-2 h-6 w-6" />
                Strategy Visualizer
              </CardTitle>
              <CardDescription>
                For example: "An AI agent performing triangular arbitrage between Uniswap, Sushiswap, and Curve on the Polygon network."
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                name="strategyDescription"
                placeholder="Describe the strategy here..."
                rows={4}
                required
                className="text-base"
              />
              {state?.error && (
                 <p className="mt-2 text-sm text-destructive">{state.error}</p>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {useFormStatus().pending && (
          <Alert className="mt-8">
            <Loader2 className="h-4 w-4 animate-spin" />
            <AlertTitle>Generation in Progress</AlertTitle>
            <AlertDescription>
              Our AI is creating your video visualization. This may take up to a minute. Please wait.
            </AlertDescription>
          </Alert>
        )}

        {state?.videoUrl && (
          <div className="mt-8">
            <h3 className="mb-4 text-center font-headline text-2xl font-bold">Generated Visualization</h3>
            <div className="aspect-video overflow-hidden rounded-lg border bg-black shadow-lg">
              <video
                src={state.videoUrl}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
