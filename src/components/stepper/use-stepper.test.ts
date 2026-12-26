import { act, renderHook } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import { useStepper } from './use-stepper';

const stepIds = ['personal', 'professional', 'review'];

describe('useStepper, Unit Test', () => {
    test('When initialized, Then it should start at the first step', () => {
        const { result } = renderHook(() => useStepper({ stepIds }));

        expect(result.current.activeStep).toBe(0);
        expect(result.current.activeStepId).toBe('personal');
        expect(result.current.isFirstStep).toBe(true);
        expect(result.current.isLastStep).toBe(false);
    });

    test('When initialStepId is passed, Then it should start at that step', () => {
        const { result } = renderHook(() => useStepper({ stepIds, initialStepId: 'review' }));

        expect(result.current.activeStep).toBe(2);
        expect(result.current.isLastStep).toBe(true);
    });

    test('When initialStepId is unknown, Then it should start at the first step', () => {
        const { result } = renderHook(() => useStepper({ stepIds, initialStepId: 'unknown' }));

        expect(result.current.activeStepId).toBe('personal');
    });

    test('When called goNext and goBack, Then it should move one step and stay in range', () => {
        const { result } = renderHook(() => useStepper({ stepIds }));

        act(() => result.current.goBack());
        expect(result.current.activeStepId).toBe('personal');

        act(() => result.current.goNext());
        expect(result.current.activeStepId).toBe('professional');

        act(() => result.current.goNext());
        act(() => result.current.goNext());
        expect(result.current.activeStepId).toBe('review');

        act(() => result.current.goBack());
        expect(result.current.activeStepId).toBe('professional');
    });

    test('When called goToStep with a known id, Then it should move to that step', () => {
        const { result } = renderHook(() => useStepper({ stepIds }));

        act(() => result.current.goToStep('review'));

        expect(result.current.activeStep).toBe(2);
    });

    test('When called goToStep with an unknown id, Then it should stay on the current step', () => {
        const { result } = renderHook(() => useStepper({ stepIds, initialStepId: 'professional' }));

        act(() => result.current.goToStep('reveiw'));

        expect(result.current.activeStepId).toBe('professional');
    });

    test('When a step is inserted before the active one, Then the active step is kept', () => {
        const { result, rerender } = renderHook((ids: string[]) => useStepper({ stepIds: ids }), {
            initialProps: stepIds,
        });
        act(() => result.current.goToStep('review'));

        rerender(['personal', 'identity', 'professional', 'review']);

        expect(result.current.activeStepId).toBe('review');
        expect(result.current.activeStep).toBe(3);
    });

    test('When activeStepId is passed, Then it should follow it and report changes', () => {
        const onStepChange = vi.fn();
        const { result, rerender } = renderHook(
            (activeStepId: string) => useStepper({ stepIds, activeStepId, onStepChange }),
            { initialProps: '' },
        );
        expect(result.current.activeStepId).toBe('personal');

        act(() => result.current.goNext());
        expect(onStepChange).toHaveBeenCalledWith('professional');
        expect(result.current.activeStepId).toBe('personal');

        rerender('review');
        expect(result.current.activeStepId).toBe('review');
    });
});
