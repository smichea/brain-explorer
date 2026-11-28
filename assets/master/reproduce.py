"""Reference analysis for the cue-integration project. Python 3, standard library."""
import csv
import math
import random
import statistics as stats
from pathlib import Path

def generate():
    rng = random.Random(513)
    rows = []
    for participant in range(1, 25):
        bias = rng.gauss(0, 1.5)
        for condition, weight in [('clear', .78), ('noisy', .32)]:
            for disparity in [-12, -6, 6, 12]:
                for _ in range(5):
                    response = bias + weight * disparity + rng.gauss(0, 2.5)
                    rows.append((participant, condition, disparity, round(response, 3)))
    return rows

def estimate(rows):
    # An intercept shared across balanced, centred disparity levels.
    intercept = stats.mean(r[3] for r in rows)
    slope = sum(r[2]*(r[3]-intercept) for r in rows)/sum(r[2]**2 for r in rows)
    return intercept, slope

def score(train, test, separate):
    fits = {c: estimate([r for r in train if not separate or r[1] == c])
            for c in ('clear', 'noisy')}
    errors = []
    for _, condition, disparity, observed in test:
        intercept, slope = fits[condition]
        errors.append((observed-intercept-slope*disparity)**2)
    return math.sqrt(stats.mean(errors))

def analyse(rows):
    gains = []
    for participant in sorted({r[0] for r in rows}):
        train = [r for r in rows if r[0] != participant]
        test = [r for r in rows if r[0] == participant]
        gains.append(score(train, test, False)-score(train, test, True))
    return stats.mean(gains), gains

if __name__ == '__main__':
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('--generate', action='store_true')
    args = parser.parse_args()
    path = Path(__file__).with_name('cue-integration.csv')
    if args.generate:
        with path.open('w', newline='') as f:
            writer = csv.writer(f, lineterminator='\n')
            writer.writerow(['participant','visual_condition','visual_deg','response_deg'])
            writer.writerows(generate())
    with path.open() as f:
        rows = [(int(r['participant']),r['visual_condition'],float(r['visual_deg']),float(r['response_deg'])) for r in csv.DictReader(f)]
    gain, individual = analyse(rows)
    print('Mean held-out RMSE reduction (degrees):', round(gain, 2))
    print('Per-participant gains:', [round(g, 2) for g in individual])
