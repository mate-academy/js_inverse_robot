'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = Object.entries(robot)
    .reduce((obj, [key, val]) => {
      obj[val] = key;

      return obj;
    }, {});

  const countObjectLength = object => Object.keys(object).length;

  if (countObjectLength(robot) !== countObjectLength(newObj)) {
    return null;
  }

  return newObj;
}

module.exports = inverseRobot;
