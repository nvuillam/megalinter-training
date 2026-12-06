"""Formatting helpers: turn reviewer scores into text for the API responses."""
from typing import Iterable
import json



def format_reviewers( names : Iterable[str], separator = ', ' ) -> str :
    """Join the reviewer names into one line."""
    return separator.join( [ name.strip() for name in names if name.strip() ] )


def format_scores(scores:dict[str,int])->str:
    """Return the scores as JSON, highest score first."""
    ordered = dict( sorted( scores.items(), key = lambda item : item[1], reverse = True ) )
    return json.dumps( ordered, indent = 2 )
