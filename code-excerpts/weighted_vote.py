"""Demonstration excerpt for combining aligned class probabilities."""

import numpy as np


def combine_probabilities(component_scores, weights):
    """Average model scores shaped as (model, flow, class)."""
    return np.average(component_scores, axis=0, weights=weights)
