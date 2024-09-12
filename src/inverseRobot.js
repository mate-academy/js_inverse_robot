'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = {};

  for (const key in robot) {
    const propetry = robot[key];

    if (newObj.hasOwnProperty(propetry)) {
      return null;
    }

    newObj[propetry] = key;
  }

  return newObj;
}

module.exports = inverseRobot;
